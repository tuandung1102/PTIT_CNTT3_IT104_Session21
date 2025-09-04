import { useMemo } from "react"


export default function Bai2() {

    const users = [
        { id: 1, name: 'Nguyễn Văn An', age: 17 },
        { id: 2, name: 'Trần Thị Bình', age: 22 },
        { id: 3, name: 'Lê Minh Châu', age: 19 },
    ]

    const filterUsers = useMemo(() => {
        return users.filter(user => user.age>18)
    }, [users])
  return (
    <div>
          <h1>Danh sach nguoi tren 18 tuoi: </h1>
          <ul>
            {filterUsers.map(user =>(
                <li key={user.id}>
                    Id: {user.id}, Ten: {user.name}, Tuoi: {user.age}
                </li>
            ))}
          </ul>
    </div>
  )
}
