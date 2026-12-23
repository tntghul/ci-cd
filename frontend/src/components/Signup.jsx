import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

const Signup = () => {
    return (
        <div className = "container my-5">
            <div className = "row justify-content-center" >
        <div className="col-md-6">
            <div className="card p-4">
                <h2 className="card-title text-center mb-4">Sign Up</h2>
                <form>
                    <div className="mb-3">
                        <label for="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                        <div id="emailHelp" className="form-text">We’ll never share your email with anyone else.</div>
                    </div>
                    <div className="mb-3">
                        <label for="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1" />
                    </div>
                    <div className="mb-3 form-field">
                        <input type="checkbox" id="exampleCheck1" className="check" />
                        <label for="exampleCheck1">Check me out</label>
                    </div>
                    <button type="submit" className="btn btn-primary theme-primary">Submit</button>
                </form>
            </div>
        </div>
          </div>  
        </div >
    )
}

export default Signup