import Reviewer from "../Images/Reviewer.png";

function Reviews({ reviews }) {
  return (
    <div className="animate-swipeUp w-full bg-gray-50 rounded-lg mb-8 pb-4 mt-8">
      <h2 className="text-3xl font-bold text-center text-gray-800  bg-gray-200 p-6 rounded-lg mb-4">
        What My Clients Say
        <h3 className="text-xl font-normal text-gray-800 py-2">
          Unsolicited and candid feedback from my clients.
           <hr className="border-t-2 border-orange-500 w-20 sm:w-28 mx-auto mt-5" />
        </h3>
      </h2>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto p-8"
        style={{
          height: "auto",
          marginBottom: "10px",
          marginTop: "10px",
        }}
      >
        {reviews?.map((testimonial, index) => {
          return (
            <div
              key={index}
              className="rounded overflow-hidden shadow-none flex flex-col justify-between bg-gray-100 border rounded-lg"
            >
              <div className="px-6 py-1 ">
                <p className="text-gray-800 text-base mb-1 mt-2 text-center">
                  <div className="font-bold text-red-400 text-center text-4xl">
                    "
                    <img
                      className="w-[25%] mx-auto border-4 border-red-400 rounded-full"
                      src={Reviewer}
                      alt="Reviewer"
                    />
                  </div>
                  <div className="mt-5">"{testimonial.review}"</div>
                </p>
                <div className="rounded overflow-hidden shadow-none px-6 py-2"></div>
              </div>
              <hr
                className="border-t-2 border-red-700 mb-2"
                style={{ width: "10%", margin: "5px auto" }}
              />
              <div>
                <p className="text-gray-800 text-base mb-3 text-center">
                  {testimonial.username}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Reviews;
