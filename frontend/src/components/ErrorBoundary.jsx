import { Component } from "react";

// Keeps a rendering or chunk-loading error from leaving a blank page.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(previous) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) this.setState({ failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="ui-page text-center" role="alert">
        <h1>Something went wrong</h1>
        <p className="my-4 text-muted">The page could not be loaded. Reloading usually fixes it.</p>
        <button type="button" className="ui-btn ui-btn-primary" onClick={() => window.location.reload()}>Reload page</button>
      </div>
    );
  }
}
