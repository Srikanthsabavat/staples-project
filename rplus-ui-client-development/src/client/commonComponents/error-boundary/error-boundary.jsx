import React from "react";
import ErrorMessage from "./error-message";

class ErrorBoundary extends React.Component {  
  constructor(props) {
    super(props);
    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.log(`Error: ${error}, Info: ${JSON.stringify(info)}`);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorMessage />
      );
    }
    return this.props.children;
  }
}


export default ErrorBoundary;