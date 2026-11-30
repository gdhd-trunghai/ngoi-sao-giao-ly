import './Field.css';

import type { InputHTMLAttributes, JSX, ReactNode, TextareaHTMLAttributes } from 'react';

export function TextField({ label, ...input }: Readonly<{
  label: string;
} & InputHTMLAttributes<HTMLInputElement>>): JSX.Element {
  return <label className="field">{label}<input {...input} /></label>;
}

export function TextAreaField({ label, ...input }: Readonly<{
  label: string;
} & TextareaHTMLAttributes<HTMLTextAreaElement>>): JSX.Element {
  return <label className="field">{label}<textarea {...input} /></label>;
}

export function CheckboxField({ label, ...input }: Readonly<{
  label: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>>): JSX.Element {
  return <label className="field-check"><input type="checkbox" {...input} />{label}</label>;
}

export function FieldGroup({ legend, children }: Readonly<{ legend: string; children: ReactNode }>): JSX.Element {
  return (
    <fieldset>
      <legend className="field-legend">{legend}</legend>
      {children}
    </fieldset>
  );
}
