import React from 'react';
import { render } from 'react-dom';
import { describe, it } from 'vitest';
import { fireEvent } from '@testing-library/react';
import { Button } from 'react-aria-components';

describe('in the browser', () => {
  it('test', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<Button>Test</Button>, container);

    const btn = document.querySelector('button');
    fireEvent.pointerDown(btn, { pointerType: 'touch', pointerId: 1 });
  });
});
