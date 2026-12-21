import SectionTitle from "../components/SectionTitle";
import CopyToClipboard from "../components/CopyToClipboard";
import ImageLoader from "../components/ImageLoader";



export default function Portfolio() {
  return (
    <>
      <div className="mt-24 mb-20 text-dark
                      md:text-xl text-lg">

        <a href='/class-scheduler-demo/'
            target='_blank'
            className=" block mx-auto w-[320px] h-[190px]"
        >
          <ImageLoader  src={`${import.meta.env.BASE_URL}img/scheduler_sky-blue.png`}
                        alt="ClassScheduler logo"/>
        </a>

        <div className="md:w-8/12 px-2 text-justify
                        flex flex-col gap-6
                        mx-auto my-6"
        >
          <p>
            I have been taking English classes with my teacher Daniel since 2025. From the beginning 
            I noticed that Daniel used to write down all of his students' progress and class schedules 
            in a couple of paper notebooks.
          </p>
          <p>
            Sometimes it was difficult to see if a student had already covered a specific chapter so
            he had to search through every page of his <b>3 notebooks</b>. Rescheduling classes was also complicated
            because sometimes he couldn't undertstand the schedule he had written down.
          </p>
          <p>
            To improve this process, I decided to create <b>Class Scheduler</b>. With this web app he can see his class schedule, but it also keeps track of every chapter 
            covered by the students making it easier to maintain a record of every student's progress.
          </p>
          <div className="md:flex text-left">
            <div className="min-w-[315px] font-bold
                            mr-2">
              Technologies used in this project:
            </div>
            MySQL, Laravel, React, TypeScript and more...
          </div>
        </div>


      {/* Image galery */}
        <div className="border h-55 md:w-8/12 px-2 mx-auto">
          <h2 className="text-center font-bold">A look inside:</h2>

          <img src="" alt="" />

        </div>




      {/* Try the demo */}
        <div className="w-fit mt-15 mx-auto
                        px-2">
          <SectionTitle title="Try The Demo" />

          <div className="flex flex-col space-y-3
                          text-left">
            <div className="md:flex block">
              <p>You can visit the demo version:</p>
              <a href="https://diegomysite.com/class-scheduler-demo/" target="_blank">
                <span className="md:ml-2 ml-0 underline 
                                  flex font-bold items-center
                                  group gap-2">
                  Class Scheduler - Demo
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={5}
                        className="size-5 stroke-gray-700 group-hover:stroke-yellow-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </a>
            </div>
            <p>To log into the demo version, you will need the following credentials:</p>
            <div>
              <div className="md:flex block">
                <span className="font-bold mr-2">
                  - Demo user:
                </span>
                <div className="flex items-center gap-2">
                  demo-user@diegomysite.com
                  <CopyToClipboard text='demo-user@diegomysite.com' />
                </div>
              </div>

              <div className="md:flex block">
                <span className="font-bold mr-2">
                  - Password:
                </span>
                <div className="flex items-center gap-2">
                  Cl4ss$chedul3r
                  <CopyToClipboard text='Cl4ss$chedul3r' />
                </div>
              </div>
            </div>
          </div>
        </div>



      {/* GitHub information */}
        <div className="text-center mt-15 px-2
                        *:mt-4">
      {/* GitHub icon */}
          <svg width="70" viewBox="14 14 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"
              className="mx-auto">
            <path d="M56.7937 84.9688C44.4187 83.4688 35.7 74.5625 35.7 63.0313C35.7 58.3438 37.3875 53.2813
              40.2 49.9063C38.9812 46.8125 39.1687 40.25 40.575 37.5313C44.325 37.0625 49.3875 39.0313 52.3875
              41.75C55.95 40.625 59.7 40.0625 64.2937 40.0625C68.8875 40.0625 72.6375 40.625 76.0125
              41.6563C78.9187 39.0313 84.075 37.0625 87.825 37.5313C89.1375 40.0625 89.325 46.625 88.1062
              49.8125C91.1062  53.375 92.7 58.1563 92.7 63.0313C92.7 74.5625 83.9812 83.2813 71.4187 
              84.875C74.6062 86.9375 76.7625 91.4375 76.7625 96.5938L76.7625 106.344C76.7625 109.156 79.1062
              110.75 81.9187 109.625C98.8875 103.156 112.2 86.1875 112.2 65.1875C112.2 38.6563 90.6375 17
              64.1062 17C37.575 17 16.2 38.6562 16.2 65.1875C16.2 86 29.4187 103.25 47.2312 109.719C49.7625
              110.656 52.2 108.969 52.2 106.438L52.2 98.9375C50.8875 99.5 49.2 99.875 47.7 99.875C41.5125
              99.875 37.8562 96.5 35.2312 90.2188C34.2 87.6875 33.075 86.1875 30.9187 85.9063C29.7937
              85.8125 29.4187 85.3438 29.4187 84.7813C29.4187 83.6563 31.2937 82.8125 33.1687 82.8125C35.8875
              82.8125 38.2312 84.5 40.6687 87.9688C42.5437 90.6875 44.5125 91.9063 46.8562 91.9063C49.2 91.9063
              50.7 91.0625 52.8562 88.9063C54.45 87.3125 55.6687 85.9063 56.7937 84.9688Z"
              fill="currentColor"
            />
          </svg>
          <p className="text-center">
            Feel free to send me an email so I can give you access to my GitHub repository:
          </p>
          <div className="flex items-center mx-auto
                          w-fit gap-2">
              6diegoh@gmail.com
              <CopyToClipboard text='6diegoh@gmail.com' />
          </div>
        </div>

      </div>
    </>
  )
}
