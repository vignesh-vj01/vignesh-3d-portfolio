import React from 'react';
import { ContactForm } from '../components/ContactForm';
import { ResourceVault } from '../components/ResourceVault';

export function ContactPage() {
  return (
    <div className="pt-16">
      <ContactForm />
      <ResourceVault />
    </div>
  );
}
