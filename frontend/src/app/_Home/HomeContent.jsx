'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import heroImage from '../../../assets/hero.png';
import styles from './style.module.css';
import logo from '../../../public/google-logo.png';
import { useAuth } from '../../context/AuthContext';

export default function HomeContent() {
  const { loginWithGoogle } = useAuth();

  return (
    <div className="relative p-[10px] mt-[40px] flex flex-col md:flex-row items-center justify-between bg-[#fafafa]">
      <div className="relative w-full md:w-1/3 mb-8 md:mb-0 flex flex-col text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl font-semibold mb-6 tracking-tight text-[#111] leading-tight">
          Tube Intelligence
        </h1>

        <p className="text-[16px] sm:text-[17px] text-[#3a3a3a] leading-relaxed mb-8 max-w-xl mx-auto md:mx-0">
          Unlock the full potential of your YouTube channel...
        </p>

        <div className="w-[25%]">
          <button className={styles.googleBtn} onClick={loginWithGoogle}>
            <span className={styles.googleIcon}>
<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 46 46">
    <path fill="#4285F4" d="M23 12.5c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6 2.69-6 6-6z"/>
    <path fill="#34A853" d="M23 0C10.3 0 0 10.3 0 23s10.3 23 23 23c12.7 0 23-10.3 23-23h-9c0 7.7-6.3 14-14 14s-14-6.3-14-14 6.3-14 14-14z"/>
    <path fill="#FBBC05" d="M23 46c12.7 0 23-10.3 23-23h-9c0 7.7-6.3 14-14 14s-14-6.3-14-14h-9c0 12.7 10.3 23 23 23z"/>
    <path fill="#EA4335" d="M46 23c0-1.5-.15-3-.42-4.42H23v8.36h12.36c-.53 2.86-2.32 5.29-4.72 6.93l7.5 5.82c4.37-4.03 7.28-9.98 7.28-16.69z"/>
  </svg>          </span>
            <span className={styles.googleText}>Subscribe with Google</span>
          </button>
        </div>
      </div>

      <div className="w-full md:w-2/3 h-64 sm:h-80 md:h-96 relative">
        <Image
          src={heroImage}
          alt="Data Analysis Illustration"
          className="object-contain w-full h-full"
          priority
        />
      </div>
    </div>
  );
}
