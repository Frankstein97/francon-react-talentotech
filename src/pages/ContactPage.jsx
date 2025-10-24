const ContactPage = () => {
  return (
    <form>
  <fieldset>
    <legend>CONTACTATE CON NOSOTROS</legend>
    <div>
      <label for="exampleInputEmail1" className="form-label mt-4">Email</label>
      <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email"></input>
      <small id="emailHelp" className="form-text text-muted">No compartiremos este mail con nadie.</small>
    </div>
    <div>
      <label for="exampleTextarea" className="form-label mt-4">Nombre Completo</label>
      <textarea className="form-control" id="exampleTextarea" rows="1"></textarea>
    </div>
    <div>
      <label for="exampleTextarea" className="form-label mt-4">Dejanos tu mensaje</label>
      <textarea className="form-control" id="exampleTextarea" rows="5"></textarea>
    </div>
    <br></br>
    <button type="submit" className="btn btn-primary">Aceptar</button>
  </fieldset>
</form>

  );
};

export default ContactPage;