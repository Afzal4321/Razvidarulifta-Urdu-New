import React from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/layouts/Layout';
import Bookslider from '@/components/Slider/Bookslider';
import BookCont from '@/components/BookComp/BookCont';

const Book = () => {
  const router = useRouter();
  const { mid, lang } = router.query;

  // Convert mid to a number (safely)
  const parsedMid = typeof mid === 'string' ? parseInt(mid) : undefined;
  const parsedLang = typeof lang === 'string' ? lang : undefined;

  return (
    <Layout>
      <Bookslider />
      <BookCont mid={parsedMid} lang={parsedLang} />
    </Layout>
  );
};

export default Book;
