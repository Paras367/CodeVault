// CVX-REACT-006
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback: (args: { error: Error; reset: () => void }) => ReactNode;
  onError?: (error: Error, info: ErrorInfo) => void;
  resetKeys?: unknown[];
}
interface State { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };
  static getDerivedStateFromError(error: Error): State { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { this.props.onError?.(error, info); }
  componentDidUpdate(prev: Props) {
    if (this.state.error && prev.resetKeys?.some((k, i) => !Object.is(k, this.props.resetKeys?.[i]))) this.reset();
  }
  reset = () => this.setState({ error: null });
  render() { return this.state.error ? this.props.fallback({ error: this.state.error, reset: this.reset }) : this.props.children; }
}
