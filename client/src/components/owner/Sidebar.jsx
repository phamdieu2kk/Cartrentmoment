import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { assets, ownerMenuLinks } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import { toast } from 'react-hot-toast';

const Sidebar = () => {
  const { user, axios, fetchUser } = useAppContext()
  const location = useLocation();
  const [image, setImage] = useState('')

  const updateImage = async () => {
    try {
      const formData = new FormData()
      formData.append('image', image)

      const { data } = await axios.post('/api/owner/update-image', formData);

      if (data.success) {
        fetchUser();
        toast.success(data.message);
        setImage('');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <div className="relative flex-col items-center w-full min-h-screen pt-8 text-sm border-r md:flex max-w-16 md:max-w-60 border-borderColor">
      {/* Avatar */}
      <div className="relative group">
        <label htmlFor="image">
          <img
            src={
              image
                ? URL.createObjectURL(image)
                : user?.image ||
                  'https://i.fbcd.co/products/resized/resized-750-500/d4c961732ba6ec52c0bbde63c9cb9e5dd6593826ee788080599f68920224e27d.jpg'
            }
            alt="user avatar"
            className="object-cover w-20 h-20 mx-auto rounded-full cursor-pointer"
          />
          <input
            type="file"
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />

          <div className="absolute top-0 bottom-0 left-0 right-0 items-center justify-center hidden rounded-full cursor-pointer bg-black/10 group-hover:flex">
            <img src={assets.edit_icon} alt="edit" className="w-6 h-6" />
          </div>
        </label>
      </div>

      {/* Save button */}
      {image && (
        <button className='absolute top-0 right-0 flex gap-1 p-2 cursor-pointer bg-primary/10 text-primary'
          onClick={updateImage}>
    Save <img src={assets.check_icon} width={13} alt="" />
  </button>
)}

      {/* User name */}
      <p className="mt-2 text-base max-md:hidden">{user?.name}</p>

      {/* Menu links */}
      <div className="w-full">
        {ownerMenuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={`relative flex items-center gap-2 w-full py-3 pl-4 first:mt-6 ${
              link.path === location.pathname
                ? 'bg-primary/10 text-primary'
                : 'text-gray-600'
            }`}
          >
            <img
              src={
                link.path === location.pathname ? link.coloredIcon : link.icon
              }
              alt="menu icon"
              className="w-5 h-5"
            />
            <span className="max-md:hidden">{link.name}</span>
            <div
              className={`${
                link.path === location.pathname && 'bg-primary'
              } w-1.5 h-8 rounded-l right-0 absolute`}
            ></div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
