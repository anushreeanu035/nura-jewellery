import { Component } from 'react'

/**
 * If WebGL is unavailable or the scene throws, show a still photograph
 * instead of an empty box.
 */
export default class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    // The fallback image is the user-facing result; log once for the console.
    console.warn('[Nūra] 3D scene failed, showing the still frame.', error)
  }

  render() {
    if (this.state.failed) {
      const { fallback, alt = '' } = this.props
      return fallback ? (
        <img className={this.props.className} src={fallback} alt={alt} />
      ) : null
    }
    return this.props.children
  }
}
