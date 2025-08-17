export const Button = ({ setOpenForm }) => {
  return (
    <button
      onClick={() => setOpenForm(true)}
      className="bg-green-900 p-2 rounded-lg text-lg font-semibold 
                     hover:bg-green-800 hover:shadow-md
                     active:bg-green-800 active:translate-y-0.5 active:shadow-inner
                     transition-all duration-75 ease-out
                     shadow-sm"
    >
      Add a complaint
    </button>
  );
};
