import csv
import random
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


def carregar_dados(nome_arquivo):
    dados = []
    labels = []

    with open(nome_arquivo, mode='r') as arquivo_csv:
        leitor = csv.DictReader(arquivo_csv)

        for linha in leitor:
            lightness = float(linha['lightness'])
            width     = float(linha['width'])
            entrada   = [1.0, lightness, width]
            dados.append(entrada)
            labels.append(int(linha['species']))

    return dados, labels


def treinar(dados, gabarito, pesos, taxa, epocas=10):
    for _ in range(epocas):
        erros_na_epoca = 0

        for i in range(len(dados)):
            soma    = sum(dados[i][j] * pesos[j] for j in range(3))
            palpite = 1 if soma > 0 else 0
            erro    = gabarito[i] - palpite

            if erro != 0:
                erros_na_epoca += 1
                for j in range(3):
                    pesos[j] += taxa * erro * dados[i][j]

        if erros_na_epoca == 0:
            break

    return pesos


def contar_acertos(dados, gabarito, pesos):
    acertos = 0

    for i in range(len(dados)):
        soma    = sum(dados[i][j] * pesos[j] for j in range(3))
        palpite = 1 if soma > 0 else 0
        if palpite == gabarito[i]:
            acertos += 1

    return acertos


def criar_modelo(taxa, epocas, embaralhar):
    # Mesma semente sempre: todo mundo obtém o mesmo resultado
    random.seed(42)
    pesos_iniciais = [random.uniform(-1, 1) for _ in range(3)]

    dados  = list(dados_dos_peixes)
    labels = list(gabarito)

    if embaralhar:
        pares = list(zip(dados, labels))
        random.shuffle(pares)
        dados, labels = zip(*pares)

    pesos   = treinar(dados, labels, pesos_iniciais, taxa, epocas)
    acertos = contar_acertos(dados_dos_peixes, gabarito, pesos)
    return pesos, acertos


# Treino inicial, quando o servidor liga
dados_dos_peixes, gabarito = carregar_dados('salmon_seabass.csv')
pesos_finais, acertos = criar_modelo(taxa=0.001, epocas=10, embaralhar=False)

print(f"✅ Perceptron treinado! Pesos finais: {pesos_finais}")
print(f"🎯 Acurácia: {acertos / len(gabarito):.2f}")


@app.route('/predict', methods=['POST'])
def predict():
    dados_recebidos = request.get_json()

    if 'lightness' not in dados_recebidos or 'width' not in dados_recebidos:
        return jsonify({'error': 'Envie os campos lightness e width'}), 400

    lightness = float(dados_recebidos['lightness'])
    width     = float(dados_recebidos['width'])
    entrada   = [1.0, lightness, width]
    soma      = sum(entrada[j] * pesos_finais[j] for j in range(3))
    predicao  = 1 if soma > 0 else 0
    label     = 'Robalo' if predicao == 1 else 'Salmão'

    return jsonify({'prediction': predicao, 'label': label})


# Recebe { "taxa": 0.001, "epocas": 10000, "embaralhar": true }
# Devolve { "acuracia", "acertos", "total", "pesos" }
@app.route('/treinar', methods=['POST'])
def treinar_novamente():
    global pesos_finais

    dados_recebidos = request.get_json()

    try:
        taxa       = float(dados_recebidos['taxa'])
        epocas     = int(dados_recebidos['epocas'])
        embaralhar = bool(dados_recebidos['embaralhar'])
    except (KeyError, TypeError, ValueError):
        return jsonify({'error': 'Envie taxa (número), epocas (inteiro) e embaralhar (true/false)'}), 400

    if taxa <= 0 or epocas < 1 or epocas > 10000:
        return jsonify({'error': 'A taxa deve ser maior que 0 e as épocas entre 1 e 10000'}), 400

    pesos, acertos = criar_modelo(taxa, epocas, embaralhar)

    # A aba Classificar passa a usar o modelo novo
    pesos_finais = pesos

    total = len(gabarito)
    print(f"🔁 Novo treino: taxa={taxa}, epocas={epocas}, embaralhar={embaralhar} -> acurácia {acertos / total:.2f}")

    return jsonify({
        'acuracia': round(acertos / total, 4),
        'acertos':  acertos,
        'total':    total,
        'pesos':    pesos,
    })


@app.route('/status', methods=['GET'])
def status():
    return jsonify({'status': 'online', 'message': 'Servidor do Classificador rodando!'})


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
