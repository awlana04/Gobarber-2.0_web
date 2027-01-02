'use client';

import { HeaderPropsType } from '@/presentation/types/header-props-type';

import DashboardTemplate from '@/templates/dashboard-template';

import Button from '@/atoms/button';
import Link from 'next/link';

type BarberProfileScreenPropsType = HeaderPropsType;

export default function BarberProfileScreen(
  props: BarberProfileScreenPropsType
) {
  return (
    <DashboardTemplate {...props} headerType='profile'>
      <section className='mx-auto mt-24 flex w-72 flex-col place-content-center items-center justify-center place-self-center sm:mt-32 lg:w-96'>
        <h3 className='mb-3 place-self-start text-3xl font-medium sm:mb-5'>
          Meu perfil
        </h3>

        <Link href={`./profile/update-user/${props.user.id}`}>
          <Button type='button' color='black'>
            Atualizar perfil
          </Button>
        </Link>
        <Link href={`./profile/update-barber/${props.user.id}`}>
          <Button type='button' color='black'>
            Atualizar perfil de barbeiro
          </Button>
        </Link>
        <Link href={`./profile/view-appointments/${props.user.id}`}>
          <Button type='button' color='black'>
            Ver agendamentos
          </Button>
        </Link>
        <Link href={'./profile/yourself'}>
          <Button type='button' color='black'>
            Ver perfil
          </Button>
        </Link>
      </section>
    </DashboardTemplate>
  );
}
