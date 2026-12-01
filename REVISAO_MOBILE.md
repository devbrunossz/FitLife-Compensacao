# Ajustes de compatibilidade — FitLife Mobile

Este pacote foi revisado para alinhar o projeto ao Expo SDK 58, que corresponde ao Expo Go instalado no iPhone informado pelo usuário.

## O que foi ajustado
- `expo`: `^58.0.0`
- `react`: `19.3.0`
- `react-native`: `0.88.0`
- `expo-status-bar`: `~58.0.5`
- `@react-native-async-storage/async-storage`: `2.2.0`
- Removida a configuração legada `expo.splash` do `app.json`.
- Adicionado `.gitignore` local com `.expo/` e `node_modules/`.

As versões de React Native e React seguem a matriz oficial do Expo SDK 58. AsyncStorage 2.2.0 é a versão recomendada na documentação do SDK 58.

## Como instalar no Windows

Abra o terminal na pasta `mobile` e execute um comando por vez:

```powershell
npm.cmd install
npx.cmd expo install --fix
npx.cmd expo-doctor
```

Se o Expo Doctor não apontar problemas, inicie:

```powershell
npx.cmd expo start --tunnel --clear
```

Mantenha o terminal aberto e leia o QR Code pelo Expo Go no iPhone.

## Importante sobre os testes
O código-fonte foi inspecionado estaticamente, mas este ambiente não possui as dependências instaladas nem um iPhone conectado. Portanto, o funcionamento no dispositivo só pode ser confirmado depois dos comandos acima e da abertura real no Expo Go.
