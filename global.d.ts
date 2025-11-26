import React from 'react';

declare global {
  type GlobalMessage = React.ReactElement | string | number | React.ReactFragment;
}
