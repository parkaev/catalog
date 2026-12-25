import { Component, type ReactNode } from 'react'

type Props = {
    children: ReactNode
}

type State = {
    hasError: boolean
}

export default class ErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false }

    static getDerivedStateFromError(): State {
        return { hasError: true }
    }

    render() {
        if (this.state.hasError) {
            return (
                <main>
                    <div role="alert">
                        <p>Что-то пошло не так</p>
                        <button className="button" type="button" onClick={() => location.reload()}>
                            Перезагрузить страницу
                        </button>
                    </div>
                </main>
            )
        }

        return this.props.children
    }
}