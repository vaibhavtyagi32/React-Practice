function Card({ name }) {
    return (
        <div className="card">
            <div className="card-image">
                <img
                    src="https://plus.unsplash.com/premium_photo-1777558743611-5353cb215d09?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="logo"
                />
            </div>

            <div className="card-body">
                <h1>Hello {name}</h1>
                <p>What's up !!</p>
            </div>
        </div>
    );
}

export default Card;