import responses from "../data/responses";

function ResponseData() {
  return (
    <div className="form-box">
      <h2>Form Responses</h2>

      {responses.map((item, index) => (
        <div className="response-card" key={index}>
          <pre>{JSON.stringify(item, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
}

export default ResponseData;