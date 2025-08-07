# POC - Evitar Re-renders em React

Esta é uma demonstração prática das principais técnicas para evitar re-renders desnecessários em aplicações React, melhorando significativamente a performance.

## 🚀 Como executar

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🎯 Técnicas Demonstradas

### 1. React.memo
- **O que é**: HOC que memoriza o resultado do componente
- **Quando usar**: Componentes que recebem as mesmas props frequentemente
- **Como funciona**: Só re-renderiza quando as props mudam

```jsx
const MemoizedComponent = memo(({ value }) => {
  return <div>{value}</div>
})
```

### 2. useMemo
- **O que é**: Hook para memorizar valores computados
- **Quando usar**: Cálculos custosos ou criação de objetos/arrays
- **Como funciona**: Só recalcula quando dependências mudam

```jsx
const expensiveValue = useMemo(() => {
  return heavyCalculation(data)
}, [data])
```

### 3. useCallback
- **O que é**: Hook para memorizar funções
- **Quando usar**: Funções passadas como props para componentes memoizados
- **Como funciona**: Mantém a mesma referência da função entre renders

```jsx
const handleClick = useCallback((id) => {
  // lógica do click
}, [dependency])
```

### 4. Otimização de Estado

#### Problemas Comuns:
- ❌ Múltiplos `useState` para dados relacionados
- ❌ Estado no componente pai quando poderia ser local
- ❌ Re-renders desnecessários por estado mal posicionado

#### Soluções:
- ✅ Usar `useReducer` para estado complexo
- ✅ Manter estado o mais próximo possível de onde é usado
- ✅ Agrupar estados relacionados

```jsx
// ❌ Problemático
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [age, setAge] = useState(0)

// ✅ Melhor
const [user, dispatch] = useReducer(userReducer, {
  name: '', email: '', age: 0
})
```

### 5. Separação de Componentes

#### Princípios:
- **Responsabilidade única**: Cada componente deve ter uma responsabilidade
- **Estado local**: Mantenha o estado onde ele é realmente necessário
- **Composição**: Use `children` e slots para evitar re-renders

```jsx
// ❌ Componente monolítico
const BigComponent = () => {
  const [userInfo, setUserInfo] = useState({})
  const [settings, setSettings] = useState({})
  const [posts, setPosts] = useState([])
  // Qualquer mudança re-renderiza tudo
}

// ✅ Componentes separados
const UserProfile = () => (
  <div>
    <UserInfo />
    <Settings />
    <Posts />
  </div>
)
```

### 6. Debug com Why Did You Render

A biblioteca **Why Did You Render** é essencial para identificar re-renders desnecessários. Ela monitora componentes e alerta quando re-renderizam por razões evitáveis.

#### Configuração:
```bash
npm install @welldone-software/why-did-you-render
```

```javascript
// wdyr.js
import React from 'react'
import whyDidYouRender from '@welldone-software/why-did-you-render'

whyDidYouRender(React, {
  trackAllPureComponents: true,
  trackHooks: true,
  logOnDifferentValues: true
})

// Marcar componentes para debug
MyComponent.whyDidYouRender = true
```

#### O que o WDYR detecta:
- 🔄 Re-renders desnecessários
- 📝 Mudanças em props/state
- 🎣 Problemas em hooks
- ⚠️ Objetos/funções inline
- 💡 Sugestões de otimização

**Veja o [Guia Completo do WDYR](./WDYR_GUIDE.md) para instruções detalhadas.**

## 🔍 O que observar na demonstração

1. **Console do navegador**: Veja quando cada componente re-renderiza
2. **Contadores de render**: Visualize quantas vezes cada componente foi renderizado
3. **Cores dos componentes**:
   - 🔴 Vermelho: Componentes que re-renderizam desnecessariamente
   - 🟢 Verde: Componentes otimizados

## 📊 Métricas de Performance

### Antes da Otimização:
- Re-renders desnecessários a cada mudança de estado
- Cálculos custosos executados repetidamente
- Funções recriadas a cada render

### Depois da Otimização:
- Re-renders apenas quando necessário
- Cálculos memoizados
- Funções estáveis
- Melhor responsividade da UI

## 🎓 Lições Aprendidas

### 1. React.memo
- Use para componentes que recebem props estáveis
- Cuidado com props que são objetos ou arrays
- Considere implementar comparação customizada se necessário

### 2. useMemo
- Use para cálculos custosos
- Não abuse - tem custo de memória
- Perfil antes de otimizar

### 3. useCallback
- Essencial quando usado com React.memo
- Cuidado com dependências desnecessárias
- Use com moderação

### 4. Estado
- Mantenha próximo de onde é usado
- Use useReducer para lógica complexa
- Evite estado no pai quando pode ser local

### 5. Arquitetura
- Separe responsabilidades
- Use composição
- Evite componentes monolíticos

## 🚫 Armadilhas Comuns

1. **Over-optimization**: Nem tudo precisa ser memoizado
2. **Dependências incorretas**: Arrays de dependências incompletas
3. **Objetos como props**: `{value: 1}` sempre é diferente
4. **Estado centralizado desnecessário**: Nem tudo precisa estar no topo
5. **Comparações rasas**: React.memo faz comparação rasa por padrão

## 🛠️ Ferramentas de Debug

- **React DevTools Profiler**: Veja quais componentes re-renderizam
- **Console logs**: Adicione logs para rastrear renders
- **Why Did You Render**: Biblioteca para debug de re-renders

## 📚 Recursos Adicionais

- [React Docs - Optimizing Performance](https://react.dev/learn/render-and-commit)
- [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Why Did You Render](https://github.com/welldone-software/why-did-you-render)

## 🤝 Contribuindo

Este é um projeto de demonstração. Sinta-se à vontade para:
- Adicionar novos exemplos
- Melhorar explicações
- Corrigir bugs
- Sugerir otimizações

---

**Lembre-se**: Otimização prematura é a raiz de todo mal. Sempre meça antes de otimizar e foque nos gargalos reais da sua aplicação.
