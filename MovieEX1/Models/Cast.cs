namespace MovieEX1.Models
{
    public class Cast
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Role { get; set; }
        public DateTime DateOfBirth { get; set; }
        public string Country { get; set; }
        public static List<Cast> CastsList = new List<Cast>();
        public bool Insert()
        {

            foreach (Cast c in CastsList)
            {
                if (c.Id == this.Id)
                {

                    return false;
                }
            }

            CastsList.Add(this);
            return true;
        }

        public static List<Cast> Read()
        {
            return CastsList;
        }

    }

}

