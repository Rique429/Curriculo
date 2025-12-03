import { useEffect, useReducer } from 'react';

type Operator = '+' | '-' | '×' | '÷' | null;

type CalculatorState = {
  display: string;
  previous: number | null;
  operator: Operator;
  overwrite: boolean;
  error: string | null;
};

type CalculatorAction =
  | { type: 'digit'; value: string }
  | { type: 'decimal' }
  | { type: 'toggle-sign' }
  | { type: 'clear-all' }
  | { type: 'clear-entry' }
  | { type: 'operator'; value: Exclude<Operator, null> }
  | { type: 'equals' }
  | { type: 'reset-error' };

const MAX_DIGITS = 12;

const initialState: CalculatorState = {
  display: '0',
  previous: null,
  operator: null,
  overwrite: false,
  error: null
};

const performOperation = (
  left: number,
  right: number,
  operator: Exclude<Operator, null>
): CalculatorState => {
  if (operator === '÷' && right === 0) {
    return {
      display: 'Erro',
      previous: null,
      operator: null,
      overwrite: true,
      error: 'Não é possível dividir por zero'
    };
  }

  let result = 0;
  switch (operator) {
    case '+':
      result = left + right;
      break;
    case '-':
      result = left - right;
      break;
    case '×':
      result = left * right;
      break;
    case '÷':
      result = left / right;
      break;
  }

  const formatted = formatResult(result);
  return {
    display: formatted,
    previous: result,
    operator: null,
    overwrite: true,
    error: null
  };
};

const formatResult = (value: number) => {
  const precision = Number(value.toPrecision(12));
  const text = precision.toString();
  return text.length > MAX_DIGITS ? precision.toExponential(6) : text;
};

const reducer = (state: CalculatorState, action: CalculatorAction): CalculatorState => {
  switch (action.type) {
    case 'digit': {
      if (state.error) {
        return { ...initialState, display: action.value };
      }
      if (state.overwrite || state.display === '0') {
        return { ...state, display: action.value, overwrite: false };
      }
      if (state.display.replace('.', '').length >= MAX_DIGITS) {
        return state;
      }
      return { ...state, display: state.display + action.value };
    }
    case 'decimal': {
      if (state.error) {
        return { ...initialState, display: '0.' };
      }
      if (state.overwrite) {
        return { ...state, display: '0.', overwrite: false };
      }
      if (state.display.includes('.')) {
        return state;
      }
      return { ...state, display: `${state.display}.` };
    }
    case 'toggle-sign': {
      if (state.error) {
        return state;
      }
      if (state.display === '0') {
        return state;
      }
      const toggled = state.display.startsWith('-')
        ? state.display.slice(1)
        : `-${state.display}`;
      return { ...state, display: toggled };
    }
    case 'clear-entry': {
      return { ...state, display: '0', overwrite: false, error: null };
    }
    case 'clear-all': {
      return { ...initialState };
    }
    case 'operator': {
      if (state.error) {
        return { ...initialState, operator: action.value };
      }
      const current = Number(state.display);
      if (state.previous !== null && state.operator && !state.overwrite) {
        const resultState = performOperation(state.previous, current, state.operator);
        return {
          ...resultState,
          operator: action.value,
          previous: resultState.error ? null : Number(resultState.display),
          overwrite: true
        };
      }
      return {
        ...state,
        previous: current,
        operator: action.value,
        overwrite: true
      };
    }
    case 'equals': {
      if (state.error || state.operator === null || state.previous === null) {
        return { ...state, operator: null };
      }
      return performOperation(state.previous, Number(state.display), state.operator);
    }
    case 'reset-error': {
      if (!state.error) {
        return state;
      }
      return { ...initialState };
    }
    default:
      return state;
  }
};

const buttonLayout = [
  ['CE', 'C', '±', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '=']
];

const keyMap: Record<string, CalculatorAction> = {
  '/': { type: 'operator', value: '÷' },
  '*': { type: 'operator', value: '×' },
  '+': { type: 'operator', value: '+' },
  '-': { type: 'operator', value: '-' },
  Enter: { type: 'equals' },
  '=': { type: 'equals' },
  Escape: { type: 'clear-all' },
  Delete: { type: 'clear-entry' },
  Backspace: { type: 'clear-entry' },
  '.': { type: 'decimal' },
  ',': { type: 'decimal' }
};

const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { key } = event;
      if (/^[0-9]$/.test(key)) {
        dispatch({ type: 'digit', value: key });
        return;
      }
      const action = keyMap[key];
      if (action) {
        event.preventDefault();
        dispatch(action);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleClick = (value: string) => {
    switch (value) {
      case 'C':
        dispatch({ type: 'clear-all' });
        break;
      case 'CE':
        dispatch({ type: 'clear-entry' });
        break;
      case '±':
        dispatch({ type: 'toggle-sign' });
        break;
      case '.':
        dispatch({ type: 'decimal' });
        break;
      case '=':
        dispatch({ type: 'equals' });
        break;
      case '+':
      case '-':
      case '×':
      case '÷':
        dispatch({ type: 'operator', value: value as Exclude<Operator, null> });
        break;
      default:
        dispatch({ type: 'digit', value });
    }
  };

  return (
    <div className="app">
      <div className="calculator">
        <div className="display" aria-label="display">
          {state.error ? state.display : state.display}
        </div>
        {state.error && (
          <div className="error" role="alert">
            {state.error}
          </div>
        )}
        <div className="grid">
          {buttonLayout.flat().map((label) => (
            <button
              key={label}
              className={`btn ${label === '=' ? 'equals' : ''} ${label === '0' ? 'zero' : ''}`}
              onClick={() => handleClick(label)}
              aria-label={`button-${label}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
