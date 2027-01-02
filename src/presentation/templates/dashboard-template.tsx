import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiGlobe, FiLogOut } from 'react-icons/fi';

import { HeaderPropsType } from '@/presentation/types/header-props-type';

import AvatarImage from '@/atoms/avatar-image';

import translate from '@/shared/utils/translate';

import GoBarberLogo from '@/public/gobarber_logo001.svg';

type DashboardTemplateType = HeaderPropsType & {
  headerType: 'dashboard' | 'profile' | 'update';
  children: React.ReactNode;
  modalOpen?: boolean;
};

export default function DashboardTemplate({
  children,
  ...props
}: DashboardTemplateType) {
  return (
    <main data-modal={props.modalOpen} className='data-[modal=true]:bg-black'>
      <header
        data-modal={props.modalOpen}
        className='fixed top-0 flex w-full flex-row place-content-between justify-between bg-black data-[modal=true]:opacity-10 max-sm:h-28 max-sm:px-4 sm:h-32 sm:px-12 md:h-40 md:px-28 lg:px-20'
      >
        <div className='flex flex-row sm:space-x-8 lg:space-x-14'>
          {props.headerType === 'dashboard' ? (
            <Image
              src={GoBarberLogo}
              alt={translate('Barber shop image')}
              className='max-sm:h-0 max-sm:w-0 max-sm:opacity-0'
            />
          ) : (
            <Link
              href='./dashboard'
              className='text-grey place-self-center text-2xl hover:cursor-pointer'
            >
              <FiArrowLeft />
            </Link>
          )}

          <div
            data-dashboard={props.headerType === 'dashboard'}
            className='flex flex-row items-center data-[dashboard=false]:absolute data-[dashboard=false]:top-24 data-[dashboard=false]:left-[50%] data-[dashboard=false]:-translate-x-[50%] sm:space-x-4'
          >
            <div
              data-isprofile={props.headerType !== 'dashboard'}
              className='data-[isprofile=true]:-mt-10 max-sm:pr-3 lg:px-4'
            >
              {props.headerType !== 'update' && (
                <AvatarImage
                  src={props.user.avatar}
                  size={
                    props.headerType === 'dashboard' ? 'large' : 'extra-large'
                  }
                />
              )}
              <div />
            </div>

            {props.headerType === 'dashboard' && (
              <div>
                <p className='text-grey max-sm:text-md sm:text-xl'>
                  {translate('Welcome')},
                  <br />
                </p>
                <span className='text-orange max-sm:text-md hover:cursor-pointer hover:underline sm:text-xl'>
                  <Link href='./profile'>{props.user.name}</Link>
                </span>
              </div>
            )}
          </div>
        </div>

        <div className='text-grey flex flex-row place-content-end items-center sm:space-x-10 sm:px-10 sm:text-2xl'>
          <div className='group relative hover:cursor-pointer'>
            <FiGlobe />

            <div className='bg-input invisible absolute z-100 mt-30 flex w-60 flex-col place-content-center content-center justify-center place-self-center rounded-2xl text-center group-hover:visible'>
              <div className='bg-input absolute -top-2 -z-100 h-10 w-10 rotate-45 place-self-center' />
              <li className='[&>ul]:hover:text-orange z-100 my-4 list-none space-y-2 text-lg'>
                <ul
                // onClick={async () => await props.setLanguage('pt-br')}
                >
                  Português do Brasil
                </ul>
                <ul
                //  onClick={async () => await props.setLanguage('en-us')}
                >
                  American English
                </ul>
              </li>
            </div>
          </div>

          <FiLogOut
            className='hover:cursor-pointer max-sm:invisible'
            onClick={props.logoutOnclick}
          />
        </div>
      </header>

      <div className='pt-32 pb-1'>{children}</div>
    </main>
  );
}
