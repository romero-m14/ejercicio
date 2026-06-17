function FormSub(params) {
  return (
    <>
      <form className="bg-white p-6 lg:p-10 rounded-xl shadow-[0_8px_0_rgba(0,0,0,0.15)] text-gray-800 flex flex-col gap-5 w-full">
        <div>
          <input
            type="text"
            placeholder="First Name"
            className="w-full px-6 py-4 border border-gray-200 rounded-md font-semibold text-sm focus:outline-none focus:border-[hsl(248,32%,49%)]"
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Last Name"
            className="w-full px-6 py-4 border border-gray-200 rounded-md font-semibold text-sm focus:outline-none focus:border-[hsl(248,32%,49%)]"
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-6 py-4 border border-gray-200 rounded-md font-semibold text-sm focus:outline-none focus:border-[hsl(248,32%,49%)]"
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full px-6 py-4 border border-gray-200 rounded-md font-semibold text-sm focus:outline-none focus:border-[hsl(248,32%,49%)]"
          />
        </div>

        <button
          type="button"
          className="w-full bg-[hsl(154,59%,51%)] hover:opacity-85 text-white font-bold tracking-wider py-4 rounded-md shadow-[inset_0_-4px_0_rgba(0,0,0,0.2)] uppercase text-sm transition-opacity cursor-pointer"
        >
          Claim your free trial
        </button>

        <p className="text-[11px] text-gray-400 text-center font-medium px-4 leading-normal">
          By clicking the button, you are agreeing to our{" "}
          <span className="text-[hsl(0,100%,74%)] font-bold cursor-pointer hover:underline">
            Terms and Services
          </span>
        </p>
      </form>
    </>
  );
}

export default FormSub;
