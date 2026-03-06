import React from 'react'

export const Footer = () => {
    //   let joke;

    // protected override async Task OnInitializedAsync()
    // {
    //     joke = await chuckService.GetRandomJoke();
    // }
  return (
    <section class="footer-container container-fluid">
    <div class="row align-items-center">

        <div class="col-12 col-md-2 d-flex justify-content-center order-1 order-md-0">
        <a href="https://github.com/TantBella" target="_blank">
            <img src="images/icons8-github-50.png" alt="Länk till github" class="me-2" />
            </a>
        <a href="https://linkedin.com/in/bella-sf" target="_blank"> 
        <img src="images/icons8-linkedin-48.png" alt="Länk till linkedin" />        
            </a>
        </div>
        {/* <div class="col-12 col-md-5 order-2 order-md-0">
        @if (joke != null)
        {
            <p class="fw-bold">@joke</p>
         }
        </div> */}
        <p id="copyright" class="col-12 col-md-5 text-center order-3 order-md-0">
            Copyright &copy; TB Tech & Design
        </p>
    </div>

</section>

  )
}
