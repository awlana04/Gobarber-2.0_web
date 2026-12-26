'use client';

import { useState } from 'react';

const useHandleSeeMore = () => {
  const [seeMore, setSeeMore] = useState<boolean>(false);

  return { seeMore, setSeeMore };
};

export default useHandleSeeMore;
