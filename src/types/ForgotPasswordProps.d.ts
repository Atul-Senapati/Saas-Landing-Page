interface CheckEmailProps {
  setEmailVerify: Dispatch<SetStateAction<boolean>>;
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
}

interface VerificationCodeProps {
  email: string;
  setEmailVerify: Dispatch<SetStateAction<boolean>>;
  setEmailVerified: Dispatch<SetStateAction<boolean>>;
}

interface NewPasswordProps {
  setEmailVerified: Dispatch<SetStateAction<boolean>>;
  email: string;
}

interface NewPasswordFormProps {
  passwordRef: React.RefObject<HTMLInputElement>;
  confirmPasswordRef: React.RefObject<HTMLInputElement>;
  handleGoBack: () => void;
  handlePasswordChange: () => Promise<void>;
}
