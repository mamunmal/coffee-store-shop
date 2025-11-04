const AddCoffee = () => {

    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const newCoffee = Object.fromEntries(formData);
        console.log(newCoffee);

        //send data to server
        fetch('http://localhost:3000/coffees', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log('After adding coffee db:', data);
            });
        }

    return (
        <div className="p-24">
            <div className="p-12 text-center space-y-4">
                <h1 className="text-6xl">Add Coffee</h1>
                <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, modi totam quae laudantium laboriosam asperiores ipsam voluptate beatae magnam accusantium dolorum necessitatibus optio, vel reiciendis et. Ab, quisquam. Impedit, voluptas.</p>
            </div>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Name</label>
                        <input type="text" name="name" className="input w-full" placeholder="Coffee Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Quantity</label>
                        <input type="text" name="quantity" className="input w-full" placeholder="Quantity" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Supplier</label>
                        <input type="text" name="supplier" className="input w-full" placeholder="Supplier Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Taste</label>
                        <input type="text" name="taste" className="input w-full" placeholder="Taste Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Category</label>
                        <input type="text" name="category" className="input w-full" placeholder="Category Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Details</label>
                        <input type="text" name="details" className="input w-full" placeholder="Details Name" />
                    </fieldset>
                </div>
                <fieldset className="fieldset bg-base-200 my-6 border-base-300 rounded-box  border p-4">
                        <label className="label">Photo</label>
                        <input type="text" name="photo" className="input w-full" placeholder="Photo URL" />
                    </fieldset>
                <input type="submit" value="Add Coffee" className="btn w-full" />
            </form>
        </div>
    );
};

export default AddCoffee;
