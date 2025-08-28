type FormValues = z.infer<typeof formSchema>;

interface FormBodyProps {
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
}
interface InputWithIconProps {
    name: string;
    control: Control<any>;
    type: string;
    placeholder: string;
    icon: React.ReactNode;
    error?: string;
  }