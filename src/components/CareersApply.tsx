'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';

const EVENT = 'rs-apply';
type ApplyDetail = { role: string; type: string };
type FormState = { name: string; email: string; phone: string; type: string; role: string };

const ROLES = [
  'Project Associate',
  'Frontend Engineer',
  'Backend Engineer',
  'Full-Stack Engineer',
  'Data Scientist',
  'Product Designer',
  'Intern',
  'Other',
];

/** Opens the application modal pre-filled for a role. */
export function ApplyButton({
  role = 'Project Associate',
  type = 'Full Time',
  className,
  children,
}: {
  role?: string;
  type?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        window.dispatchEvent(new CustomEvent<ApplyDetail>(EVENT, { detail: { role, type } }))
      }
    >
      {children}
    </button>
  );
}

const PHONE_RE = /^\+?[0-9][0-9\s()-]{6,18}$/;

export default function ApplyModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', type: 'Full Time', role: 'Project Associate' });
  const [resume, setResume] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    const onApply = (e: Event) => {
      const { role, type } = (e as CustomEvent<ApplyDetail>).detail;
      setForm((f) => ({ ...f, role, type }));
      setStatus('idle');
      setError('');
      dialog.current?.showModal();
    };
    window.addEventListener(EVENT, onApply);
    return () => window.removeEventListener(EVENT, onApply);
  }, []);

  const set = (name: keyof FormState) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [name]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!PHONE_RE.test(form.phone.trim())) {
      setError('Please enter a valid phone number, for example +91 98765 43210.');
      return;
    }
    if (!resume) {
      setError('Please upload your resume.');
      return;
    }
    try {
      setStatus('submitting');
      const body = new FormData();
      body.append('name', form.name);
      body.append('email', form.email);
      body.append('phone', form.phone.trim());
      body.append('role', form.role);
      body.append('type', form.type);
      body.append('resume', resume);
      const res = await fetch('/api/apply', { method: 'POST', body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit application');
      setStatus('success');
      setForm((f) => ({ ...f, name: '', email: '', phone: '' }));
      setResume(null);
    } catch (err) {
      setStatus('idle');
      setError(err instanceof Error ? err.message : 'Failed to submit application. Please try again.');
    }
  }

  return (
    <dialog
      ref={dialog}
      className="cr-modal"
      aria-labelledby={titleId}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
    >
      <div className="cr-modal-card">
        <button type="button" className="cr-modal-x" aria-label="Close" onClick={() => dialog.current?.close()}>
          ✕
        </button>

        {status === 'success' ? (
          <div className="cr-done">
            <h2 id={titleId}>Application received</h2>
            <p>Thank you. Check your email for a confirmation. We typically respond within 5–7 days.</p>
            <button type="button" className="cr-btn cr-btn-dark" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 id={titleId}>Apply for a role</h2>
            <p className="cr-modal-sub">We typically respond within 5–7 days.</p>

            <div className="cr-row">
              <label>
                Full name
                <input required value={form.name} onChange={set('name')} placeholder="Jane Doe" autoComplete="name" />
              </label>
              <label>
                Email
                <input required type="email" value={form.email} onChange={set('email')} placeholder="jane@doe.com" autoComplete="email" />
              </label>
            </div>

            <label>
              Phone number
              <input
                required
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={set('phone')}
                placeholder="+91 98765 43210"
                autoComplete="tel"
                pattern="\+?[0-9][0-9\s()\-]{6,18}"
                title="Enter a phone number, digits only, with an optional + country code"
              />
            </label>

            <div className="cr-row">
              <label>
                Position type
                <select required value={form.type} onChange={set('type')}>
                  <option value="Full Time">Full Time</option>
                  <option value="Intern">Intern</option>
                </select>
              </label>
              <label>
                Role
                <select required value={form.role} onChange={set('role')}>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                  {form.role === 'General Application' && <option value="General Application">General Application</option>}
                </select>
              </label>
            </div>

            <label>
              Resume (PDF/DOC)
              <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files?.[0] ?? null)} />
              <small>Your resume is attached to the application email.</small>
            </label>

            {error && (
              <p className="cr-error" role="alert">
                {error}
              </p>
            )}

            <div className="cr-modal-acts">
              <button type="button" className="cr-btn cr-btn-line" onClick={() => dialog.current?.close()}>
                Cancel
              </button>
              <button type="submit" className="cr-btn cr-btn-dark" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Submitting…' : 'Submit application'}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
