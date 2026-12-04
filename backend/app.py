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


def calcular_acuracia(dados, gabarito, pesos):
    acertos = 0

    for i in range(len(dados)):
        soma    = sum(dados[i][j] * pesos[j] for j in range(3))
        palpite = 1 if soma > 0 else 0
        if palpite == gabarito[i]:
            acertos += 1

    return acertos / len(dados)


random.seed(42)
pesos_iniciais = [random.uniform(-1, 1) for _ in range(3)]
dados_dos_peixes, gabarito = carregar_dados('salmon_seabass.csv')
pesos_finais = treinar(dados_dos_peixes, gabarito, pesos_iniciais, taxa=0.001)
acuracia = calcular_acuracia(dados_dos_peixes, gabarito, pesos_finais)

print(f"✅ Perceptron treinado! Pesos finais: {pesos_finais}")
print(f"🎯 Acurácia: {acuracia:.2f}")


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


@app.route('/status', methods=['GET'])
def status():
    return jsonify({'status': 'online', 'message': 'Servidor do Classificador rodando!'})


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
