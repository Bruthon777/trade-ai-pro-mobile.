# TRADE AI PRO MOBILE — MERCADO REAL

Projeto novo e independente. Base inicial Expo + React Native + TypeScript.

## Estado real desta entrega
- Interface inicial mobile: implementada.
- Tipos e avaliador conservador experimental: implementados como base de código, ainda sem conexão a dados.
- Integração real com corretoras: não implementada.
- Captura visual Android / MediaProjection: não implementada.
- Janela flutuante nativa Kotlin: não implementada.
- STOP ALL nativo: não implementado; o texto na tela é apenas visual.
- APK: não gerado nem validado nesta entrega.

## Requisitos
Node.js LTS e npm. Para recursos Android nativos, será necessário um ambiente de compilação Android (normalmente computador ou CI).

## Executar
```bash
npm install
npx expo start
```

## Regras do produto
- Apenas análise informativa e execução manual pelo usuário.
- Sem ordens automáticas, gale ou martingale.
- Nunca mostrar dados simulados como mercado real.
- Em dados insuficientes ou inválidos, retornar WAIT/AGUARDAR.
- Previsões são experimentais e não garantem resultado.

## Próximas etapas
1. Instalar dependências e executar typecheck.
2. Adicionar testes automatizados ao motor.
3. Implementar adaptadores de dados públicos autorizados, com carimbo de tempo.
4. Projetar módulos Android nativos para captura consentida e overlay, com validação em dispositivo.
5. Validar cada plataforma individualmente.
