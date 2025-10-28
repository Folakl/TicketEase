import React from 'react'

const Features = () => {

    const content =[
        {
            title: "Create Tickets",
            description : "Quickly raise and assign tickets with smart forms and validations."
        },
        {
            title: "Track Progress",
            description: "Monitor open, in-progress, and closed tickets in real-time.",
        },
         {
            title: "Collaborate Easily",
            description: "Manage your team’s workflow with smooth ticket updates and statuses.",
         }
    ]
  return (
    <div className='bg-green-200'>
        <h3 className='text-center font-bold text-2xl text-green-700 pt-5'>Features</h3>
     <div className='flex flex-wrap justify-center  gap-5 py-5'>
          {content.map((content,index)=>(
        <div key={index} className="bg-white shadow-2xl w-[300px] rounded-2xl p-6 hover:shadow-xl transition">
             <h3 className="text-xl font-semibold text-green-700     mb-2">
              {content.title}
            </h3>
            <p className="text-gray-600 text-wrap">{content.description}</p>
        </div>

       ))}
     </div>
    </div>
  )
}

export default Features