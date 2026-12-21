import SectionTitle from "../components/SectionTitle"
import CopyToClipboard from "../components/CopyToClipboard";
import ImageLoader from "../components/ImageLoader";


export default function Home() {
  return (
    <>
      {/* TOP */}
      <div className="sticky top-0 flex
                      h-screen md:h-6/12 items-center
                      justify-center">
        <div className="md:flex mt-14 mx-auto
                        items-center">
          <div className="flex items-center justify-center
                          mx-auto w-50">
            <ImageLoader  src={`${import.meta.env.BASE_URL}img/circulo_cv.png`}
                          alt="Diego Hernández"/>
          </div>

          <div className="text-center text-dark *:mt-2">
            <h1 className="font-mono text-5xl">
              Diego Hernández Hernández
            </h1>
            <span className="text-3xl">Web Developer</span>

            <div className="flex w-fit mx-auto gap-1 ">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m9 13.5 3 3m0 0 3-3m-3 3v-6m1.06-4.19-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
              </svg>
              <a  href={`${import.meta.env.BASE_URL}Diego Hernández Hernández - Resume_website version.pdf`}
                  download
                  className="underline"
              >
                <span>Download this resume in PDF.</span>
              </a>
            </div>
          </div>
        </div>
      </div>



    {/* BOTTOM */}
      <div className="relative z-10 bg-dark 
                      min-h-1/2 md:pt-0 flex
                      shadow-[0_-6px_6px_0_rgba(0,0,0,0.3)]">
        <div className="md:flex items-center text-light
                        min-h-1/2">

        {/* About Me */}
          <div className="md:w-8/12 mb-10 mt-5 md:pb-0">
            <div className="w-full md:w-10/12 px-2
                            md:mx-auto text-xl text-center">

              <SectionTitle title="ABOUT ME"/>

              <p>
                I'm 34 years old, I was born in Mexico and I have 10 years of experience in IT. 
              </p><br />
              <p>
                I specialize in web development using React and Laravel but I'm always willing to 
                learn new frameworks and technologies to expand my knowledge.
              </p><br />
              <p>
                I enjoy learning new things, but I also like to share my knowledge and help others
                when its needed.
              </p><br />
              <p>
                I'm currently based in Nuevo León, but I'm open to relocating anywhere.
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="w-[320px] mx-auto border-2 border-light mb-10 md:mb-0">

            <SectionTitle title="GENERAL INFO" />
            <div className="*:flex *:gap-2 *:mt-3 p-2">
              <div>
                {/*Mail icon*/}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
                <div className="group flex gap-2">
                    6diegoh@gmail.com
                  <div className="hidden group-hover:inline-flex">
                    <CopyToClipboard text='6diegoh@gmail.com' />
                  </div>
                </div>
              </div>

              <div>
                {/*Location icon*/}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                <div>

                  <span>Guadalupe, Nuevo León, Mexico</span><br />
                  <span>(Open to relocation)</span>
                </div>
              </div>

              <div>
                {/*Graduation cap icon*/}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
                <div >
                  <span className="font-bold">Computer Systems Engineering</span>
                  <br />
                  <span>Instituto Tecnológico de Nuevo León</span>
                  <br />
                  <span>(From 2011 to 2016)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}