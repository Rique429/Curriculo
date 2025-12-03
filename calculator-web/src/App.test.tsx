import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Calculator', () => {
  const clickSequence = async (sequence: string[]) => {
    const user = userEvent.setup();
    for (const label of sequence) {
      await user.click(screen.getByRole('button', { name: `button-${label}` }));
    }
  };

  beforeEach(() => {
    render(<App />);
  });

  it('performs addition', async () => {
    await clickSequence(['7', '+', '3', '=']);
    expect(screen.getByLabelText('display')).toHaveTextContent('10');
  });

  it('performs subtraction', async () => {
    await clickSequence(['9', '-', '4', '=']);
    expect(screen.getByLabelText('display')).toHaveTextContent('5');
  });

  it('performs multiplication', async () => {
    await clickSequence(['8', '×', '6', '=']);
    expect(screen.getByLabelText('display')).toHaveTextContent('48');
  });

  it('performs division', async () => {
    await clickSequence(['8', '÷', '4', '=']);
    expect(screen.getByLabelText('display')).toHaveTextContent('2');
  });

  it('handles chained operations sequentially', async () => {
    await clickSequence(['2', '+', '3', '×', '4', '=']);
    expect(screen.getByLabelText('display')).toHaveTextContent('20');
  });

  it('handles division by zero', async () => {
    await clickSequence(['8', '÷', '0', '=']);
    expect(screen.getByLabelText('display')).toHaveTextContent('Erro');
    expect(screen.getByRole('alert')).toHaveTextContent('dividir por zero');
  });

  it('clears entry and all', async () => {
    await clickSequence(['5', '6', 'CE']);
    expect(screen.getByLabelText('display')).toHaveTextContent('0');
    await clickSequence(['1', '2', '+', '3', 'C']);
    expect(screen.getByLabelText('display')).toHaveTextContent('0');
  });
});
