import { useState } from "react"
import hero from "../assets/rabbit_green.png"

const Sell = () => {
  const [fromDate, setFromDate] = useState({
    name: "",
    email: "",
    websiteUrl: "",
    askingPrice: "",
    monthlyRevenue: "",
    decs: "",
  })
  const [currentStep, setCurrentStep] = useState(1)
  const [submissionStatus, setSubmissionStatus] = useState(null)

  const handleCharge = (e) => {
    const { name, value } = e.target
    setFromDate((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmissionStatus("submitting")

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSubmissionStatus("success");
      setFromDate({
        name: "",
        email: "",
        websiteUrl: "",
        askingPrice: "",
        monthlyRevenue: "",
        decs: "",
      })
      setCurrentStep(1)
    } catch {
      setSubmissionStatus("error")
    }
  }

  const nextStep = () => setCurrentStep((prev) => prev + 1)
  const prevStep = () => setCurrentStep((prev) => prev - 1)

  return (
    <div className="min-h-screen mt-14 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto relative">
        <div className="absolute w-60 h-60 bg-[#de66ff] rounded-full blur-3xl right-1 -translate-x-1/2 opacity-50 top-2"></div>

        <div data-aos="fade-up" className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl sm:tracking-tight lg:text-5xl">
            Sell Your Website
          </h1>
          <img
            src={hero}
            alt="Emoji"
            className="absolute right-20 -top-10 md:top-4 -translate-y-1/2 w-32 h-32 md:rotate-12"
          />
          <p className="mt-5 max-w-5xl mx-auto text-xl text-gray-400">
           I focus on delivering high-quality, performance-optimized websites that are easy to maintain and scale. Whether you need a business website, portfolio, or e-commerce store, I provide websites that are professional, fast, and ready for launch.
          </p>
        </div>

        <div data-aos="fade-up" className="shadow-xl bg-white rounded-2xl overflow-hidden">
          <div className="bg-gray-100 h-2">
            <div
              className="bg-purple-600 h-2 transition-all duration-300 ease-in-out"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            ></div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 sm:p-10">
            {submissionStatus === "success" ? (
              <div className="text-center py-12">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <svg
                    className="h-6 w-6 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h2 className="mt-3 text-2xl font-bold text-gray-900">
                  Submission Successful
                </h2>
                <p className="mt-2 text-gray-600">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus dignissimos, ducimus blanditiis iure dolorum
                  laudantium voluptatibus eveniet odit iusto ea?
                </p>
                <button
                  type="button"
                  onClick={() => setSubmissionStatus(null)}
                  className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Submit Another Website
                </button>
              </div>
            ) : submissionStatus === "error" ? (
              <div className="text-center py-12">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                  <svg
                    className="h-6 w-6 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
                <h2 className="mt-3 text-2xl font-bold text-gray-900">
                  Submission Failed
                </h2>
                <p className="mt-2 text-gray-600">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusamus dignissimos, ducimus blanditiis iure dolorum
                  laudantium voluptatibus eveniet odit iusto ea?
                </p>
                <button
                  type="button"
                  onClick={() => setSubmissionStatus(null)}
                  className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <>
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Basic Information
                      </h2>
                      <p className="mt-1 text-gray-600">
                        Tell us about yourself and your website.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={fromDate.name}
                          onChange={handleCharge}
                          required
                          className="mt-1 w-full block text-black border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={fromDate.email}
                          onChange={handleCharge}
                          required
                          className="mt-1 w-full block text-black border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="website"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Website URL
                      </label>
                      <div className="mt-1 flex rounded-md shadow-sm">
                        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500">
                          http://
                        </span>
                        <input
                          type="url"
                          id="website"
                          name="websiteUrl"
                          value={fromDate.websiteUrl}
                          onChange={handleCharge}
                          required
                          placeholder="www.example.com"
                          className="flex-1 block w-full text-black border border-gray-300 rounded-r-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={
                          !fromDate.name ||
                          !fromDate.email ||
                          !fromDate.websiteUrl
                        }
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next: Financial Details
                      </button>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="mt-3 text-2xl font-bold text-gray-900">
                        Financial Details
                      </h2>
                      <p className="mt-2 text-gray-600">
                        Help us understand the value of your website.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="askingPrice"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Asking Price ($)
                        </label>
                        <div className="relative mt-1 rounded-md shadow-sm">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500">$</span>
                          </div>
                          <input
                            type="number"
                            id="askingPrice"
                            name="askingPrice"
                            value={fromDate.askingPrice}
                            onChange={handleCharge}
                            required
                            className="w-full block text-black border border-gray-300 rounded-md shadow-sm pl-7 pr-12 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="0.00"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="monthlyRevenue"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Monthly Revenue ($)
                        </label>
                        <div className="relative mt-1 rounded-md shadow-sm">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500">$</span>
                          </div>
                          <input
                            type="number"
                            id="monthlyRevenue"
                            name="monthlyRevenue"
                            value={fromDate.monthlyRevenue}
                            onChange={handleCharge}
                            required
                            className="w-full block text-black border border-gray-300 rounded-md shadow-sm pl-7 pr-12 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="0.00"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Next: Additional Details
                      </button>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="mt-3 text-2xl font-bold text-gray-900">
                        Additional Details
                      </h2>
                      <p className="mt-2 text-gray-600">
                        Tell us about your Website and why you're selling.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label
                          htmlFor="decs"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Website Description
                        </label>
                        <div className="mt-1">
                          <textarea
                            id="decs"
                            name="decs"
                            rows={6}
                            value={fromDate.decs}
                            onChange={handleCharge}
                            required
                            className="w-full block text-black border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Describe your website..."
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={submissionStatus === "submitting"}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                      >
                        {submissionStatus === "submitting"
                          ? "Processing..."
                          : "Submit Listing"}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default Sell
