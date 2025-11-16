using Microsoft.AspNetCore.Mvc;
using MovieEX1.Models;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MovieEX1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CastController : ControllerBase
    {
        private readonly Cast MovieModels = new Cast();
        // GET: api/<CastController>
        [HttpGet]
        public IActionResult Get()
        {
            return Ok(Cast.Read());
        }



        // POST api/<CastController>
        [HttpPost]
        public IActionResult Post([FromBody] Cast C)
        {
            if (C == null)
            {
                return BadRequest("No Cast data received.");
            }

            bool success = C.Insert();

            if (success)
            {
                return StatusCode(StatusCodes.Status201Created, "Cast added successfully.");

            }

            return Conflict("A cast member with the same Id already exists.");

        }




    }
}
