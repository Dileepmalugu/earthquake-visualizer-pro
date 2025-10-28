import React from 'react'

export default class ErrorBoundary extends React.Component{
  constructor(props){ super(props); this.state={hasError:false} }
  static getDerivedStateFromError(){ return {hasError:true} }
  componentDidCatch(err, info){ console.error('ErrorBoundary', err, info) }
  render(){
    if(this.state.hasError) return <div style={{padding:12,background:'#fee2e2',color:'#7f1d1d'}}>Something went wrong.</div>
    return this.props.children
  }
}
