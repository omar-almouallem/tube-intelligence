'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function withAuth(Component) {
  return function ProtectedComponent(props) {
    const router = useRouter();

    useEffect(() => {
      const token = localStorage.getItem('appAccessToken');
      if (!token) {
        router.replace('/');
      }
    }, [router]);

    return <Component {...props} />;
  };
}
