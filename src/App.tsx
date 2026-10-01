/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home2 } from './components/Home2';

export default function App() {
  return (
    <main id="main-content" className="w-full min-h-screen h-screen overflow-hidden bg-[#18181B]">
      {/* Primary Front Page: HOME 2 with no menus and no outbound links */}
      <Home2 />
    </main>
  );
}
