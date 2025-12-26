// src/components/Logo.tsx
import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

export function Logo({ className = '', onClick }: LogoProps) {
  return (
    <Link 
      to="/" 
      className={`inline-flex items-center ${className}`}
      onClick={onClick}
    >
      <div className="flex items-center space-x-3 group">
        {/* Logo Image */}
        <div className="relative">
          <img
            src="https://scontent.flun2-1.fna.fbcdn.net/v/t39.30808-6/372985420_1016910799736545_2456238730276267986_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEWGXqpAjQpGEF_FLsn0c02t0yyInVrK0m3TLIidWsrSedf_ngQ_tQwGWxWjVX2sI5SIaDa8UNXWvx9WCLpDnoY&_nc_ohc=uCRHW-vLFhQQ7kNvwEiupMD&_nc_oc=Adl0bO7CcGRw-oAqjEEWQfHGtCiMlfWwcyejf1pqpiGM0HgLcuBIyElnKluQlk86AJw&_nc_zt=23&_nc_ht=scontent.flun2-1.fna&_nc_gid=BlDEJld1yY_tm9hP2Mzwzw&oh=00_AflofShPOEfEdRKHbDTWLeu0VSu5sEmDTtjYyOqEuTa9aA&oe=695370FF"
            alt="Line-Age Group Logo"
            className="w-10 h-10 rounded-full border-2 border-corporate-sky/30 group-hover:border-corporate-sky/60 transition-all duration-300"
            loading="eager"
          />
          {/* Glow effect on hover */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-corporate-sky/20 to-corporate-teal/20 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
        </div>
        
        {/* Logo Text */}
        <div className="flex flex-col">
          <span className="text-xl font-serif font-bold tracking-wide text-white">
            LINE-AGE
          </span>
          <span className="text-xs font-display font-medium tracking-widest text-corporate-sky/80">
            GROUP
          </span>
        </div>
      </div>
    </Link>
  );
}

// Alternative: Logo with just the image
export function LogoSimple({ className = '', onClick }: LogoProps) {
  return (
    <Link 
      to="/" 
      className={`inline-block ${className}`}
      onClick={onClick}
    >
      <div className="relative group">
        <img
          src="https://scontent.flun2-1.fna.fbcdn.net/v/t39.30808-6/372985420_1016910799736545_2456238730276267986_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEWGXqpAjQpGEF_FLsn0c02t0yyInVrK0m3TLIidWsrSedf_ngQ_tQwGWxWjVX2sI5SIaDa8UNXWvx9WCLpDnoY&_nc_ohc=uCRHW-vLFhQQ7kNvwEiupMD&_nc_oc=Adl0bO7CcGRw-oAqjEEWQfHGtCiMlfWwcyejf1pqpiGM0HgLcuBIyElnKluQlk86AJw&_nc_zt=23&_nc_ht=scontent.flun2-1.fna&_nc_gid=BlDEJld1yY_tm9hP2Mzwzw&oh=00_AflofShPOEfEdRKHbDTWLeu0VSu5sEmDTtjYyOqEuTa9aA&oe=695370FF"
          alt="Line-Age Group Logo"
          className="w-12 h-12 rounded-full border-2 border-corporate-sky/30 group-hover:border-corporate-sky/60 group-hover:scale-105 transition-all duration-300"
          loading="eager"
        />
        {/* Glow effect */}
        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-corporate-sky/10 to-corporate-teal/10 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300 -z-10" />
      </div>
    </Link>
  );
}