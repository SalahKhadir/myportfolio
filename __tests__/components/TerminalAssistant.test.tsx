import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TerminalAssistant from '../../components/TerminalAssistant';
import { LanguageProvider } from '../../components/LanguageContext';

jest.mock('react-markdown', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = jest.fn();

describe('TerminalAssistant Component', () => {
  it('renders toggle button and toggles open/close state with backdrop blur', () => {
    const { container } = render(
      <LanguageProvider>
        <TerminalAssistant />
      </LanguageProvider>
    );

    const toggleBtn = screen.getByRole('button', { name: /Open Sal/i });
    expect(toggleBtn).toBeInTheDocument();

    // Initially drawer has opacity-0 pointer-events-none
    const backdrop = container.querySelector('.backdrop-blur-xs');
    expect(backdrop).toHaveClass('opacity-0');

    // Click toggle button to open
    fireEvent.click(toggleBtn);
    expect(backdrop).toHaveClass('opacity-100');

    // Click backdrop to close
    if (backdrop) {
      fireEvent.click(backdrop);
      expect(backdrop).toHaveClass('opacity-0');
    }
  });

  it('renders CV download action and contact info in assistant response', () => {
    render(
      <LanguageProvider>
        <TerminalAssistant />
      </LanguageProvider>
    );

    // CV Download Link exists with download attribute and target _blank
    const cvLinks = screen.getAllByRole('link', { name: /Download CV/i });
    expect(cvLinks.length).toBeGreaterThan(0);
    const cvLink = cvLinks[0];
    expect(cvLink).toHaveAttribute('href', '/Salah_KHADIR_CV_en.pdf');
    expect(cvLink).toHaveAttribute('target', '_blank');
    expect(cvLink).toHaveAttribute('download');

    // Email link and copy button exist
    const emailLink = screen.getByRole('link', { name: /salah\.khadir@outlook\.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:salah.khadir@outlook.com');

    const copyBtn = screen.getByRole('button', { name: /Copy email address/i });
    expect(copyBtn).toBeInTheDocument();

    // LinkedIn link exists
    const linkedinLink = screen.getByRole('link', { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute('href', 'https://linkedin.com/in/salah-khadir');
    expect(linkedinLink).toHaveAttribute('target', '_blank');
  });
});
