import SmokeFadeIn from "./SmokeFadeIn";

const Contact = () => {
  return (
    <div className="w-full h-full items-center justify-center">
      <SmokeFadeIn visibleOnLoad={true}>
        <div className="w-full max-w-md sm:max-w-lg mb-10 md:max-w-2xl lg:max-w-6xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-20">
          <div className="text-left text-4xl sm:text-5xl lg:text-6xl text-white mb-8 lg:mb-12">
            <p>Contact</p>
            <p className="pt-5 text-xl">
              Drop me an email at{" "}
              <a href="mailto:sepybaghaei@gmail.com" className="underline">
                sepybaghaei@gmail.com
              </a>
              , and I&apos;ll get back to you as soon as I can
            </p>
          </div>
        </div>
      </SmokeFadeIn>
    </div>
  );
};

export default Contact;
