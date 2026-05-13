import Input from "./Input";

const StepTwo = () => {
  return (
    <>
      <Input title="Email" type="email" />
      <Input title="Phone number" />
      <Input title="Password" type="password" />
      <Input title="Confirm password"  type="password"/>
    </>
  );
};

export default StepTwo;
