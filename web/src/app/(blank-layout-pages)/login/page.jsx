// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'
import LoginV1 from '../../../views/pages/auth/LoginV1'

export const metadata = {
  title: 'Login',
  description: 'Login to your account'
}

const LoginPage = () => {
  // Vars
  const mode = getServerMode()

  return (
    <div className='flex flex-col justify-center items-center min-bs-[100dvh] p-6'>
      <LoginV1 mode={mode} />
    </div>
  )
}

export default LoginPage
