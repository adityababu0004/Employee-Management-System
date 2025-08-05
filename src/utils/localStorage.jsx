    localStorage.clear()
    const employees = [
  {
    "id": 1,
    "firstName": "Arjun",
    "email": "alice@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "failed": false,
        "completed": false,
        "title": "Complete onboarding",
        "description": "Finish all onboarding steps for the new project.",
        "date": "2025-04-20",
        "category": "Onboarding"
      },
      {
        "active": true,
        "newTask": false,
        "failed": false,
        "completed": false,
        "title": "Update project documentation",
        "description": "Revise the project documentation to include recent changes.",
        "date": "2025-04-18",
        "category": "Documentation"
      },
      {
        "active": false,
        "newTask": false,
        "failed": true,
        "completed": false,
        "title": "Fix bug in user authentication",
        "description": "Resolve the issue where users cannot log in.",
        "date": "2025-04-15",
        "category": "Bug Fix"
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Priya",
    "email": "bob@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "failed": false,
        "completed": false,
        "title": "Develop new feature",
        "description": "Implement the new feature requested by the client.",
        "date": "2025-04-19",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "failed": true,
        "completed": false,
        "title": "Optimize database queries",
        "description": "Improve the performance of database queries.",
        "date": "2025-04-17",
        "category": "Optimization"
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Ravi",
    "email": "charlie@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "failed": false,
        "completed": false,
        "title": "Conduct user testing",
        "description": "Organize and execute user testing sessions.",
        "date": "2025-04-20",
        "category": "Testing"
      },
      {
        "active": true,
        "newTask": false,
        "failed": false,
        "completed": false,
        "title": "Analyze user feedback",
        "description": "Review and summarize feedback from user testing.",
        "date": "2025-04-18",
        "category": "Analysis"
      },
      {
        "active": false,
        "newTask": false,
        "failed": true,
        "completed": false,
        "title": "Update user interface",
        "description": "Revise the user interface based on feedback.",
        "date": "2025-04-16",
        "category": "UI Update"
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Neha",
    "email": "diana@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "failed": false,
        "completed": false,
        "title": "Prepare project presentation",
        "description": "Create a presentation for the upcoming project meeting.",
        "date": "2025-04-20",
        "category": "Presentation"
      },
      {
        "active": true,
        "newTask": false,
        "failed": false,
        "completed": false,
        "title": "Schedule team meeting",
        "description": "Organize a meeting with the project team.",
        "date": "2025-04-19",
        "category": "Scheduling"
      },
      {
        "active": false,
        "newTask": false,
        "failed": true,
        "completed": false,
        "title": "Update project roadmap",
        "description": "Revise the project roadmap to reflect current progress.",
        "date": "2025-04-17",
        "category": "Planning"
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Vikram",
    "email": "eve@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "failed": false,
        "completed": false,
        "title": "Write project report",
        "description": "Draft the final report for the project.",
        "date": "2025-04-20",
        "category": "Reporting"
      },
      {
        "active": true,
        "newTask": false,
        "failed": false,
        "completed": false,
        "title": "Review project budget",
        "description": "Examine and update the project budget.",
        "date": "2025-04-18",
        "category": "Budgeting"
      },
      {
        "active": false,
        "newTask": false,
        "failed": true,
        "completed": false,
        "title": "Finalize project documentation",
        "description": "Complete the final version of the project documentation.",
        "date": "2025-04-16",
        "category": "Documentation"
      }
    ]
  }
]


  const admin = [
    {
      "id": 6,
      "email": "admin@example.com ",
      "password": "123"
    }
  ];


 export  const setLocalStorage=()=>{
   localStorage.setItem('employees' , JSON.stringify(employees))
   localStorage.setItem('admin',JSON.stringify(admin))
  }

  export  const getLocalStorage=()=>{
        const employess= JSON.parse(localStorage.getItem('employees'))
     const admin= JSON.parse(localStorage.getItem('admin'))
          return {employees,admin}
  }
 

