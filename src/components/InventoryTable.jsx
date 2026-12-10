import React, { useEffect, useState } from 'react'
import { fetchInventory } from '../features/branchInventory/branchInventorySlice'
import { useDispatch, useSelector } from 'react-redux'
import { Pencil, Trash } from 'lucide-react';



const InventoryTable = () => {
  const {inventory,getInventoryStatus} = useSelector(state=>state.inventory)
  const dispatch = useDispatch()
    const [showEditModal, setShowEditModal] = useState(false);
  
  useEffect(()=>{
    if(getInventoryStatus==='idle'){
      dispatch(fetchInventory())
    }
  },[dispatch,getInventoryStatus])
  console.log(inventory)

  if(getInventoryStatus==='loading'){
    return <p>Loading Inventory...</p>
  }
  return (
    <div>
      <p>Recent Stock</p>
          <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Branch Management</h2>
          <p>Manage branches.</p>
        </div>

        <span className="table-count">
          {inventory.length} Branches
        </span>
      </div>

      <div className="responsive-table-wrapper">
        <table className="responsive-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {inventory.length > 0 ? (
              inventory.map((inv, index) => (
                <tr key={inv.id}>
                  <td>{index + 1}</td>

                  <td>
                    <div className="table-user">
                      <div className="user-avatar">
                        {inv.name?.charAt(0).toUpperCase()}
                      </div>
                      <span>{inv.name}</span>
                    </div>
                  </td>

                  <td>{inv.description}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(inv.id)}
                    >
                      <Pencil className="inline-block size-5 text-orange-300" />
                    </button>

                    |

                    <button
                      type="button"
                      onClick={() => handleDelete(inv.id)}
                    >
                      <Trash className="inline-block size-5 text-red-500" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="empty-table">
                  No branches found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* EDIT BRANCH MODAL */}
      {showEditModal && (
        <EditBranchForm
          id={selectedBranchId}
          onClose={handleCloseModal}
        />
      )}

    </div>
    </div>
  )
}

export default InventoryTable