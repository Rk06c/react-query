import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getUsers, createUser, updateUser, deleteUser } from '../util/localStorageApi'
import PulseLoader from '../styles/PulseLoader'

function UseQueryDemo() {
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    age: '',
    country: '',
  })
  const [isEditing, setIsEditing] = useState(false)

  const { data: users, isLoading, isError, error } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  })

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
      resetForm()
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, user }) => updateUser(id, user),
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
      resetForm()
      setIsEditing(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
    },
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isEditing) {
      updateMutation.mutate({ id: formData.id, user: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      age: '',
      country: '',
    })
  }

  const handleEdit = (user) => {
    setFormData(user)
    setIsEditing(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteMutation.mutate(id)
    }
  }

  if (isLoading) return <PulseLoader/>
  if (isError) return <div>Error: {error.message}</div>

  return (
    <div className='container'>
      <h2 className='form-h2'>{isEditing ? 'Edit User' : 'Add User'}</h2>
      <form className='form' onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleInputChange}
          required
        />
        <button type="submit" className='btn-form'>
          {isEditing ? 'Update' : 'Create'}
        </button>
        {isEditing && (
          <button type="button" onClick={() => {
            resetForm()
            setIsEditing(false)
          }}>
            Cancel
          </button>
        )}
      </form>

      <h2 className='form-h2'>User List</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Country</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users?.data?.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>{user.country}</td>
              <td>
                <button className='btn-form' onClick={() => handleEdit(user)}>Edit</button>
                <button className='btn-form' onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {(createMutation.isLoading || updateMutation.isLoading || deleteMutation.isLoading) && (
        <div>Processing...</div>
      )}
      {createMutation.isError && (
        <div>Error creating user: {createMutation.error.message}</div>
      )}
      {updateMutation.isError && (
        <div>Error updating user: {updateMutation.error.message}</div>
      )}
      {deleteMutation.isError && (
        <div>Error deleting user: {deleteMutation.error.message}</div>
      )}
    </div>
  )
}

export default UseQueryDemo