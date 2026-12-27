


export default function RegisterAuthForm() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        padding: "40px 16px",
        fontStyle: "normal",
      }}
    >
      <div
        style={{ maxWidth: "380px", width: "100%", padding: "32px" }}
        className="mx-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        {/* Header */}
        <div style={{ marginBottom: "28px" }}>
          <h2
            style={{ marginBottom: "8px" }}
            className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            Register Form
          </h2>

          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Enter your information below to create an account
          </p>
        </div>

        {/* Form */}
        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Full Name */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label
              htmlFor="name"
              className="block text-sm font-medium leading-none text-zinc-950 dark:text-zinc-50"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="John Doe"
              required
              style={{ height: "40px", padding: "0 12px" }}
              className="w-full rounded-md border border-zinc-200 bg-transparent text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
            />
          </div>

          {/* Email */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label
              htmlFor="email"
              className="block text-sm font-medium leading-none text-zinc-950 dark:text-zinc-50"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="example@gmail.com"
              required
              style={{ height: "40px", padding: "0 12px" }}
              className="w-full rounded-md border border-zinc-200 bg-transparent text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
            />
          </div>

          {/* Password */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label
              htmlFor="password"
              className="block text-sm font-medium leading-none text-zinc-950 dark:text-zinc-50"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••••••••"
              required
              style={{ height: "40px", padding: "0 12px" }}
              className="w-full rounded-md border border-zinc-200 bg-transparent text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
            />
          </div>

          {/* Confirm Password */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium leading-none text-zinc-950 dark:text-zinc-50"
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••••••"
              required
              style={{ height: "40px", padding: "0 12px" }}
              className="w-full rounded-md border border-zinc-200 bg-transparent text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              backgroundColor: "#18181b",
              color: "#fafafa",
              height: "40px",
              marginTop: "6px",
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
