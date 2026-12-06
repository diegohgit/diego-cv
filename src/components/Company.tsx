type ActivityType = {
  id : number;
  description : string;
}

export type CompanyType = {position   : string;
                           years      : string;
                           website   ?: string;
                           name       : string;
                           location  ?: string;
                           activities : Array<ActivityType>;
}

export default function Company({company}:{company:CompanyType}) {

  const { position, years, website,
          name, activities, location } = company


  return (
    <>
      <div className='md:w-6/10 md:text-xl mt-8
                      mx-auto'>


      {/* Position and years */}
        <div className='flex gap-6 text-xl
                        mb-2 md:text-2xl'
        >
          <h3 className="font-bold">{position}</h3>
          <span className="italic">{years}</span>
        </div>


      {/* Company name and location */}
        <span className="italic *:mr-2">
          {
            website ? (
              <a  href={website}
                  target="_blank"
                  className="underline"
              >
                {name}
              </a>
            ) : (
              <span>{name}</span>
            )
          }

          | {location}
        </span>


      {/* List of activities */}
        <ul className='list-disc mt-2 pl-5'>
          {
            activities.map((act:ActivityType) =>
              <li key={act.id}>{act.description}</li>
            )
          }
        </ul>
      </div>
    </>
  )
}
