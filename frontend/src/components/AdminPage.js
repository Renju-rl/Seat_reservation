// import { useState, useEffect } from "react";

// function AdminPage({ adminId }) {
    
//     const [foodname, setFoodname] = useState('');
//     const [price, setPrice] = useState('');
//     const [category, setCategory] = useState('');
//     const [foods, setFoods] = useState([]);
//     const [foodImage, setFoodImage] = useState(null);
//     const [editingFoodId, setEditingFoodId] = useState(null);

//     // VIEW FOOD
//     const fetchFoods = async () => {

//         try {
//             const response = await fetch(
//                 'http://127.0.0.1:8000/api/foodView'
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.detail || 'Unable to load food');
//             }

//             setFoods(data);

//         } catch (error) {
//             alert(error.message);
//         }
//     };

//     useEffect(() => {
//         fetchFoods();
//     }, []);

//     // ADD AND UPDATE FOOD
//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         const formData = new FormData();

//         if (!editingFoodId) {
//             formData.append('admin_id', adminId);
//         }

//         formData.append('foodname', foodname);
//         formData.append('price', price);
//         formData.append('food_category', category);

//         if (foodImage) {
//             formData.append('food_image', foodImage);
//         }

//         try {

//             const url = editingFoodId
//                 ? `http://127.0.0.1:8000/api/food/${editingFoodId}`
//                 : 'http://127.0.0.1:8000/api/foodID';

//             const response = await fetch(url, {
//                 method: editingFoodId ? 'PUT' : 'POST',
//                 body: formData
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.detail || 'Unable to save food');
//             }

//             alert(data.message);

//             setFoodname('');
//             setPrice('');
//             setCategory('');
//             setFoodImage(null);
//             setEditingFoodId(null);

//             fetchFoods();

//         } catch (error) {
//             alert(error.message);
//         }
//     };

//     // EDIT FOOD
//     const handleEdit = (food) => {

//         setEditingFoodId(food.id);

//         setFoodname(food.foodname);
//         setPrice(food.price);
//         setCategory(food.food_category);
//         setFoodImage(null);

//         window.scrollTo({
//             top: 0,
//             behavior: "smooth"
//         });
//     };

//     // DELETE FOOD
//     const handleDelete = async (foodId) => {

//         const confirmDelete = window.confirm(
//             'Are you sure you want to delete this food?'
//         );

//         if (!confirmDelete) return;

//         try {

//             const response = await fetch(
//                 `http://127.0.0.1:8000/api/food/${foodId}`,
//                 {
//                     method: 'DELETE'
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.detail || 'Unable to delete food');
//             }

//             alert(data.message);

//             setFoods(prev =>
//                 prev.filter(food => food.id !== foodId)
//             );

//         } catch (error) {
//             alert(error.message);
//         }
//     };

//     return (

//         <div className="admin-dashboard">

//             <header className="admin-header">

//                 <div className="admin-brand">

//                     <span className="admin-brand-icon">
//                         F
//                     </span>

//                     <div>
//                         <h2>Food Management</h2>
//                         <p>Admin Dashboard</p>
//                     </div>
            
//                 </div>

//                 <div className="admin-profile">

//                     <span className="admin-profile-icon">
//                         A
//                     </span>

//                     <span>Administrator</span>

//                 </div>

//             </header>

//             <main className="admin-main">

//                 <section className="admin-welcome">

//                     <div>

//                         <p className="admin-subtitle">
//                             ADMINISTRATION
//                         </p>

//                         <h1>Manage Your Food Menu</h1>

//                         <p className="admin-description">
//                             Add, manage and organize your food items easily.
//                         </p>

//                     </div>

//                     <div className="admin-welcome-icon">
//                         🍽️
//                     </div>

//                 </section>

//                 <section className="admin-stats">

//                     <div className="admin-stat-card">

//                         <span className="stat-icon">
//                             🍔
//                         </span>

//                         <div>
//                             <p>Total Food Items</p>
//                             <h3>{foods.length}</h3>
//                         </div>

//                     </div>

//                     <div className="admin-stat-card">

//                         <span className="stat-icon">
//                             📂
//                         </span>

//                         <div>
//                             <p>Food Categories</p>

//                             <h3>
//                                 {
//                                     new Set(
//                                         foods.map(food => food.food_category)
//                                     ).size
//                                 }
//                             </h3>

//                         </div>

//                     </div>

//                 </section>

//                 <section className="admin-content">

//                     {/* ADD FOOD */}

//                     <div className="admin-form-card">

//                         <div className="section-heading">

//                             <div>
//                                 <span className="section-label">
//                                     FOOD MANAGEMENT
//                                 </span>

//                                 <h2>Add New Food</h2>
//                             </div>

//                             <span className="heading-icon">
//                                 ＋
//                             </span>

//                         </div>

//                         <form className="food-form" onSubmit={handleSubmit}>

//                             <div className="food-form-group">

//                                 <label>Food Name</label>

//                                 <input type="text" placeholder="Enter food name" value={foodname} 
//                                 onChange={e =>setFoodname(e.target.value)}required/>

//                             </div>

//                             <div className="food-form-group">

//                                 <label>Price (₹)</label>

//                                 <input type="number" placeholder="Enter price" value={price} 
//                                 onChange={e => setPrice(e.target.value)} min="1" required/>

//                             </div>

//                             <div className="food-form-group">

//                                 <label>Category</label>

//                                 <input type="text" placeholder="Enter food category" value={category} 
//                                 onChange={e => setCategory(e.target.value)} required/>

//                             </div>

//                             <div className="food-form-group">

//                                 <label>Food Image</label>

//                                 <input type="file" accept="image/*" onChange={(e) => setFoodImage(e.target.files[0])} 
//                                 required={!editingFoodId}/>

//                             </div>

//                             <button className="food-add-button" type="submit">
//                                 {editingFoodId ? 'Update Food' : '＋ Add Food Item'}
//                             </button>

//                             {editingFoodId && (
//                                 <button
//                                     type="button" onClick={() => {
//                                         setEditingFoodId(null);
//                                         setFoodname('');
//                                         setPrice('');
//                                         setCategory('');
//                                         setFoodImage(null);
//                                     }}> Cancel Edit </button>
//                             )}
//                         </form>
//                     </div>
//                     {/* MANAGE FOOD */}
//                     <div className="admin-food-card">
//                         <div className="section-heading">
//                             <div>
//                                 <span className="section-label"> YOUR MENU </span>
//                                 <h2>Manage Food</h2>
//                             </div>
//                             <span className="food-count">{foods.length} Items</span>
//                         </div>
//                         <div className="food-list">
//                             {foods.map(food => (
//                                 <div className="food-item" key={food.id}>
//                                     {/* FOOD IMAGE */}
//                                     <div className="food-item-icon">
//                                         {food.food_image ? (
//                                             <img src={`http://127.0.0.1:8000/${food.food_image}`} alt={food.foodname} width="70" height="70"
//                                                 style={{
//                                                     objectFit: "cover",
//                                                     borderRadius: "10px"
//                                                 }}/>
//                                         ) : (
//                                             <span>🍽️</span>
//                                         )}
//                                     </div>
//                                     <div className="food-item-details">
//                                         <h3>{food.foodname}</h3>
//                                         <p>{food.food_category}</p>
//                                     </div>
//                                     <div className="food-item-price"> ₹{food.price} </div>
//                                     <button className="food-edit-button" onClick={() => handleEdit(food)}> Edit </button>
//                                     <button className="food-delete-button" onClick={() => handleDelete(food.id)}> Delete </button>
//                                 </div>
//                             ))}
//                             {foods.length === 0 && (
//                                 <div className="empty-food-list">
//                                     <span>🍽️</span>
//                                     <h3>No Food Items Yet</h3>
//                                     <p>Add your first food item using the form.</p>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </section>
//             </main>
//         </div>
//     );
// }
// export default AdminPage;




import { useState, useEffect } from "react";

function AdminPage({ adminId }) {

    const [foodname, setFoodname] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [spiceLevel, setSpiceLevel] = useState('Medium');
    const [servesPeople, setServesPeople] = useState(1);
    const [tags, setTags] = useState('');
    const [isAvailable, setIsAvailable] = useState(true);

    const [foods, setFoods] = useState([]);
    const [foodImage, setFoodImage] = useState(null);
    const [editingFoodId, setEditingFoodId] = useState(null);

    // VIEW FOOD
    const fetchFoods = async () => {

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/foodView'
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to load food');
            }

            setFoods(data);

        } catch (error) {
            alert(error.message);
        }
    };

    useEffect(() => {
        fetchFoods();
    }, []);

    // RESET FORM
    const resetForm = () => {
        setFoodname('');
        setPrice('');
        setCategory('');
        setDescription('');
        setSpiceLevel('Medium');
        setServesPeople(1);
        setTags('');
        setIsAvailable(true);
        setFoodImage(null);
        setEditingFoodId(null);
    };

    // ADD AND UPDATE FOOD
    const handleSubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        if (!editingFoodId) {
            formData.append('admin_id', adminId);
        }

        formData.append('foodname', foodname);
        formData.append('price', price);
        formData.append('food_category', category);
        formData.append('description', description);
        formData.append('spice_level', spiceLevel);
        formData.append('serves_people', servesPeople);
        formData.append('tags', tags);
        formData.append('is_available', isAvailable);

        if (foodImage) {
            formData.append('food_image', foodImage);
        }

        try {

            const url = editingFoodId
                ? `http://127.0.0.1:8000/api/food/${editingFoodId}`
                : 'http://127.0.0.1:8000/api/foodID';

            const response = await fetch(url, {
                method: editingFoodId ? 'PUT' : 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to save food');
            }

            alert(data.message);

            resetForm();
            fetchFoods();

        } catch (error) {
            alert(error.message);
        }
    };

    // EDIT FOOD
    const handleEdit = (food) => {

        setEditingFoodId(food.id);

        setFoodname(food.foodname);
        setPrice(food.price);
        setCategory(food.food_category);
        setDescription(food.description || '');
        setSpiceLevel(food.spice_level || 'Medium');
        setServesPeople(food.serves_people || 1);
        setTags(food.tags || '');
        setIsAvailable(food.is_available);

        setFoodImage(null);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE FOOD
    const handleDelete = async (foodId) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this food?'
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/food/${foodId}`,
                {
                    method: 'DELETE'
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to delete food');
            }

            alert(data.message);

            setFoods(prev =>
                prev.filter(food => food.id !== foodId)
            );

        } catch (error) {
            alert(error.message);
        }
    };

    return (

        <div className="admin-dashboard">

            <header className="admin-header">

                <div className="admin-brand">

                    <span className="admin-brand-icon">
                        F
                    </span>

                    <div>
                        <h2>Food Management</h2>
                        <p>Admin Dashboard</p>
                    </div>

                </div>

                <div className="admin-profile">

                    <span className="admin-profile-icon">
                        A
                    </span>

                    <span>Administrator</span>

                </div>

            </header>

            <main className="admin-main">

                <section className="admin-welcome">

                    <div>

                        <p className="admin-subtitle">
                            ADMINISTRATION
                        </p>

                        <h1>Manage Your Food Menu</h1>

                        <p className="admin-description">
                            Add, manage and organize your food items easily.
                        </p>

                    </div>

                    <div className="admin-welcome-icon">
                        🍽️
                    </div>

                </section>

                <section className="admin-stats">

                    <div className="admin-stat-card">

                        <span className="stat-icon">
                            🍔
                        </span>

                        <div>
                            <p>Total Food Items</p>
                            <h3>{foods.length}</h3>
                        </div>

                    </div>

                    <div className="admin-stat-card">

                        <span className="stat-icon">
                            📂
                        </span>

                        <div>
                            <p>Food Categories</p>

                            <h3>
                                {
                                    new Set(
                                        foods.map(food => food.food_category)
                                    ).size
                                }
                            </h3>

                        </div>

                    </div>

                </section>

                <section className="admin-content">

                    {/* ADD FOOD */}

                    <div className="admin-form-card">

                        <div className="section-heading">

                            <div>
                                <span className="section-label">
                                    FOOD MANAGEMENT
                                </span>

                                <h2>
                                    {editingFoodId ? 'Update Food' : 'Add New Food'}
                                </h2>
                            </div>

                            <span className="heading-icon">
                                ＋
                            </span>

                        </div>

                        <form className="food-form" onSubmit={handleSubmit}>

                            <div className="food-form-group">

                                <label>Food Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter food name"
                                    value={foodname}
                                    onChange={e => setFoodname(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="food-form-group">

                                <label>Price (₹)</label>

                                <input
                                    type="number"
                                    placeholder="Enter price"
                                    value={price}
                                    onChange={e => setPrice(e.target.value)}
                                    min="1"
                                    required
                                />

                            </div>

                            <div className="food-form-group">

                                <label>Category</label>

                                <input
                                    type="text"
                                    placeholder="Example: Veg, Non-Veg, Dessert"
                                    value={category}
                                    onChange={e => setCategory(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="food-form-group">

                                <label>Description</label>

                                <textarea
                                    placeholder="Enter food description"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    rows="3"
                                />

                            </div>

                            <div className="food-form-group">

                                <label>Spice Level</label>

                                <select
                                    value={spiceLevel}
                                    onChange={e => setSpiceLevel(e.target.value)}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>

                            </div>

                            <div className="food-form-group">

                                <label>Serves People</label>

                                <input
                                    type="number"
                                    min="1"
                                    value={servesPeople}
                                    onChange={e => setServesPeople(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="food-form-group">

                                <label>Tags</label>

                                <input
                                    type="text"
                                    placeholder="Example: spicy, chicken, popular"
                                    value={tags}
                                    onChange={e => setTags(e.target.value)}
                                />

                            </div>

                            <div className="food-form-group">

                                <label>Food Availability</label>

                                <select
                                    value={String(isAvailable)}
                                    onChange={e => setIsAvailable(e.target.value === 'true')}
                                >
                                    <option value="true">Available</option>
                                    <option value="false">Not Available</option>
                                </select>

                            </div>

                            <div className="food-form-group">

                                <label>Food Image</label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={e => setFoodImage(e.target.files[0])}
                                    required={!editingFoodId}
                                />

                            </div>

                            <button className="food-add-button" type="submit">
                                {editingFoodId ? 'Update Food' : '＋ Add Food Item'}
                            </button>

                            {editingFoodId && (

                                <button
                                    type="button"
                                    onClick={resetForm}
                                >
                                    Cancel Edit
                                </button>

                            )}

                        </form>

                    </div>

                    {/* MANAGE FOOD */}

                    <div className="admin-food-card">

                        <div className="section-heading">

                            <div>
                                <span className="section-label">
                                    YOUR MENU
                                </span>

                                <h2>Manage Food</h2>
                            </div>

                            <span className="food-count">
                                {foods.length} Items
                            </span>

                        </div>

                        <div className="food-list">

                            {foods.map(food => (

                                <div className="food-item" key={food.id}>

                                    <div className="food-item-icon">

                                        {food.food_image ? (

                                            <img
                                                src={`http://127.0.0.1:8000/${food.food_image}`}
                                                alt={food.foodname}
                                                width="70"
                                                height="70"
                                                style={{
                                                    objectFit: "cover",
                                                    borderRadius: "10px"
                                                }}
                                            />

                                        ) : (
                                            <span>🍽️</span>
                                        )}

                                    </div>

                                    <div className="food-item-details">

                                        <h3>{food.foodname}</h3>

                                        <p>{food.food_category}</p>

                                        <p>
                                            Spice: {food.spice_level} |
                                            Serves: {food.serves_people}
                                        </p>

                                        <p>
                                            {food.is_available ? 'Available' : 'Not Available'}
                                        </p>

                                    </div>

                                    <div className="food-item-price">
                                        ₹{food.price}
                                    </div>

                                    <button
                                        className="food-edit-button"
                                        onClick={() => handleEdit(food)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="food-delete-button"
                                        onClick={() => handleDelete(food.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            ))}

                            {foods.length === 0 && (

                                <div className="empty-food-list">

                                    <span>🍽️</span>

                                    <h3>No Food Items Yet</h3>

                                    <p>
                                        Add your first food item using the form.
                                    </p>

                                </div>

                            )}

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default AdminPage;