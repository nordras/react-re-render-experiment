# 🐛 Guia Why Did You Render

## O que é o Why Did You Render (WDYR)?

O **Why Did You Render** é uma biblioteca de debug que monitora seus componentes React e te avisa quando eles re-renderizam por razões que poderiam ser evitadas. É como ter um detector de performance automático para sua aplicação React.

## 🚀 Configuração

### 1. Instalação
```bash
npm install @welldone-software/why-did-you-render
```

### 2. Configuração Básica
Crie um arquivo `wdyr.js`:

```javascript
import React from 'react'

if (import.meta.env.DEV) {
  const whyDidYouRender = await import('@welldone-software/why-did-you-render')
  
  whyDidYouRender.default(React, {
    trackAllPureComponents: true,
    trackHooks: true,
    logOnDifferentValues: true,
    collapseGroups: true,
    include: [/.*DebugComponent.*/],
    exclude: [/^BrowserRouter/, /^Link/, /^Route/],
    titleColor: 'green',
    diffNameColor: 'aqua'
  })
}
```

### 3. Importar antes do React
No seu `main.jsx`:

```javascript
import './wdyr' // ANTES do React
import React from 'react'
import ReactDOM from 'react-dom/client'
```

## 🎯 Como Marcar Componentes para Debug

### Método 1: Propriedade whyDidYouRender
```javascript
const MyComponent = () => {
  return <div>Conteúdo</div>
}
MyComponent.whyDidYouRender = true
```

### Método 2: Via Configuração
```javascript
whyDidYouRender(React, {
  include: [/.*MyComponent.*/], // Todos que contém "MyComponent"
  trackAllPureComponents: true   // Ou todos os componentes memo/PureComponent
})
```

## 📊 Interpretando os Logs

### 🔄 Re-render Normal
```
🔄 MyComponent re-rendered
reason: props changed
changes:
  user: {name: 'João'} ➜ {name: 'Maria'}
```

### ⚠️ Re-render Desnecessário
```
⚠️ MyComponent re-rendered unnecessarily
reason: props are different objects with same values
changes:
  data: {id: 1} ➜ {id: 1} (diferentes referências!)
```

### 🎣 Hook Changes
```
🎣 MyComponent hooks changed
useState[0]: 0 ➜ 1
useMemo[1]: recalculated because dependencies changed
```

## 🚨 Problemas Comuns Detectados

### 1. Objetos/Arrays Inline
```javascript
// ❌ Problemático - novo objeto toda vez
<Component data={{name: 'test'}} />
<Component items={[1, 2, 3]} />

// ✅ Soluções
const data = {name: 'test'}
const data = useMemo(() => ({name: 'test'}), [])
const items = useMemo(() => [1, 2, 3], [])
```

### 2. Funções Inline
```javascript
// ❌ Problemático - nova função toda vez
<Component onClick={() => handleClick()} />
<Component onSubmit={(data) => submit(data)} />

// ✅ Soluções
const handleClick = useCallback(() => {...}, [])
<Component onClick={handleClick} />
```

### 3. Props Instáveis
```javascript
// ❌ Problemático
const ParentComponent = () => {
  const [count, setCount] = useState(0)
  
  return (
    <ChildComponent 
      config={{theme: 'dark'}} // Novo objeto toda vez
      onClick={() => {}}        // Nova função toda vez
    />
  )
}

// ✅ Otimizado
const ParentComponent = () => {
  const [count, setCount] = useState(0)
  
  const config = useMemo(() => ({theme: 'dark'}), [])
  const handleClick = useCallback(() => {}, [])
  
  return (
    <ChildComponent 
      config={config}
      onClick={handleClick}
    />
  )
}
```

### 4. Dependências Incompletas
```javascript
// ❌ Problemático
const MyComponent = ({ data, filter }) => {
  const processedData = useMemo(() => {
    return data.filter(item => item.type === filter)
  }, [data]) // Faltou 'filter' nas dependências!
  
  return <div>{processedData.length}</div>
}

// ✅ Correto
const processedData = useMemo(() => {
  return data.filter(item => item.type === filter)
}, [data, filter]) // Todas as dependências
```

## ⚙️ Opções de Configuração Avançadas

```javascript
whyDidYouRender(React, {
  // Tracking
  trackAllPureComponents: true,    // Rastrear todos memo/PureComponent
  trackHooks: true,                // Rastrear mudanças em hooks
  trackExtraHooks: [               // Hooks customizados
    ['useMyCustomHook', true]
  ],
  
  // Filtering
  include: [/.*Component.*/],      // Incluir apenas estes
  exclude: [/^Router/, /^Link/],   // Excluir estes
  
  // Logging
  logOnDifferentValues: true,      // Log quando valores são diferentes
  logOwnerReasons: true,           // Log razões do componente pai
  hotReloadBufferMs: 500,          // Buffer para hot reload
  
  // Aparência
  titleColor: 'green',             // Cor do título
  diffNameColor: 'aqua',           // Cor das diferenças
  collapseGroups: true,            // Colapsar grupos no console
  
  // Avançado
  notifier: console.log,           // Função custom para logs
  onlyLogs: false,                 // Apenas logs, sem patches
  ignoreFunctions: true            // Ignorar comparação de funções
})
```

## 🎯 Estratégias de Debug

### 1. Debug Progressivo
```javascript
// Comece com componentes específicos
MyComponent.whyDidYouRender = true

// Depois expanda para categorias
whyDidYouRender(React, {
  include: [/.*Form.*/, /.*Modal.*/]
})

// Por último, ative para tudo (cuidado!)
whyDidYouRender(React, {
  trackAllPureComponents: true
})
```

### 2. Debug Condicional
```javascript
// Apenas em desenvolvimento
if (import.meta.env.DEV) {
  MyComponent.whyDidYouRender = true
}

// Apenas para usuário específico
if (import.meta.env.DEV && window.location.search.includes('debug=true')) {
  whyDidYouRender(React, { trackAllPureComponents: true })
}
```

### 3. Debug por Feature
```javascript
// Debug apenas componentes de uma feature
whyDidYouRender(React, {
  include: [/.*Dashboard.*/, /.*Chart.*/], // Feature de dashboard
  exclude: [/.*Test.*/]                     // Excluir componentes de teste
})
```

## 📈 Métricas e Análise

### Como Medir Impacto
1. **Contadores de Render**: Adicione contadores nos componentes
2. **Performance Timeline**: Use React DevTools Profiler
3. **Console Logs**: Monitore frequência de logs do WDYR
4. **Métricas Customizadas**: Implemente contadores próprios

### Exemplo de Contador
```javascript
let renderCount = 0

const MyComponent = () => {
  renderCount++
  console.log(`MyComponent rendered ${renderCount} times`)
  
  return <div>Conteúdo</div>
}
```

## 🚀 Dicas de Performance

### 1. Priorize pelos Logs
- Foque nos componentes com mais re-renders desnecessários
- Priorize componentes "pesados" (muitos elementos filhos)

### 2. Use Ferramentas Complementares
- **React DevTools Profiler**: Para análise visual
- **React DevTools Components**: Para inspecionar props/state
- **Performance Timeline**: Para impacto real na performance

### 3. Automated Checks
```javascript
// Adicione alertas para muitos re-renders
let renderCount = 0
const MyComponent = () => {
  renderCount++
  if (renderCount > 10) {
    console.warn(`MyComponent rendered ${renderCount} times - investigate!`)
  }
  return <div>Conteúdo</div>
}
```

## 🚫 Limitações e Cuidados

1. **Performance Impact**: WDYR adiciona overhead - use apenas em desenvolvimento
2. **False Positives**: Nem todo re-render é um problema
3. **Ruído**: Muitos logs podem ser overwhelming
4. **Compatibilidade**: Algumas bibliotecas podem não ser compatíveis

## 📚 Recursos Adicionais

- [Documentação Oficial](https://github.com/welldone-software/why-did-you-render)
- [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/)
- [Guia de Performance React](https://react.dev/learn/render-and-commit)

---

**Lembre-se**: O objetivo é otimizar onde realmente importa. Use WDYR para identificar oportunidades, mas sempre meça o impacto real na experiência do usuário!
