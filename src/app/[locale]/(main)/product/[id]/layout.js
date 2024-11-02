const layout = ({ children }) => {
  return (
    <div className="flex justify-center">
      <div className="w-full  max-w-7xl   ">
        <div className=" ">{children}</div>
      </div>
    </div>
  );
};
export default layout;
