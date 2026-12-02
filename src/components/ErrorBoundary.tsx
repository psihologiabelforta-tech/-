import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Произошла ошибка при загрузке данных.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-paper text-ink flex items-center justify-center p-6">
          <div className="max-w-md w-full border-2 border-ink bg-paper p-6 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-khaki">
              Час Пик 2ПЛ · Сбой раздела
            </p>
            <h1 className="font-display text-2xl font-bold text-ink">
              Не удалось обновить данные
            </h1>
            <p className="text-sm text-ink/75">
              Попробуйте обновить страницу. Если проблема повторится, проверьте
              настройки доступа базы данных.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] bg-ink px-5 py-2.5 text-xs font-semibold text-paper hover:bg-khaki transition-colors"
            >
              Перезагрузить страницу
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
