$(function(){
  $('.slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    prevArrow:".leftArrow",
    nextArrow:".rightArrow",
    dots: true,
    dotsClass: `slider-dots`,
  });
});

// Slick Carousel for Responsive Product Slide

$(function(){
  $('.categorySlider').slick({
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    prevArrow:".arrowLeft",
    nextArrow:".arrowRight",
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      }
    ]
  });
});


// *** */ Search Popup js***
        $(document).ready(function() {
            // সার্চ আইকনে ক্লিক করলে পপআপ দেখাও
            $("#searchIcon").click(function() {
                $("#searchPopup").fadeIn(300);
                $("#searchInput").focus();
            });

            // ক্লোজ বাটনে ক্লিক করলে পপআপ লুকাও
            $("#closeBtn").click(function() {
                $("#searchPopup").fadeOut(300);
            });

            // পপআপের বাইরে ক্লিক করলে বন্ধ করবে
            $(window).click(function(event) {
                if ($(event.target).hasClass('search-popup')) {
                    $("#searchPopup").fadeOut(300);
                }
            });

            // এন্টার কী প্রেস করলে সার্চ একশন (ঐচ্ছিক)
            $("#searchInput").keypress(function(e) {
                if (e.which == 13) {
                    var query = $(this).val();
                    if (query.trim() !== "") {
                        alert("Searching for: " + query);
                        // এখানে আপনার সার্চ লজিক যোগ করুন (যেমন: রিডাইরেক্ট বা AJAX)
                    }
                }
            });
        });



        //*** */ Counter Animation js***
        document.addEventListener('DOMContentLoaded', function() {
    const counterSection = document.getElementById('counterSection');
    const counters = document.querySelectorAll('.counter-number');
    const counterItems = document.querySelectorAll('.counter-item');
    
    let animated = false;
    
    function animateCounters() {
        if (animated) return;
        
        counterItems.forEach(item => {
            item.classList.add('animated');
        });
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    if (current > target) current = target;
                    counter.textContent = Math.floor(current) + '+';
                    setTimeout(updateCounter, 30);
                } else {
                    counter.textContent = target + '+';
                }
            };
            
            updateCounter();
        });
        
        animated = true;
    }
    
    // Use Intersection Observer to trigger animation when section is in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });
    
    observer.observe(counterSection);
    
    // Alternative: Trigger on scroll without Intersection Observer (fallback)
    function checkScroll() {
        const sectionTop = counterSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight * 0.8 && !animated) {
            animateCounters();
        }
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check on load
});

// ***Testimonial Slider***

$(function(){
  $('.testimonialSlider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    prevArrow:".left",
    nextArrow:".right",
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
});

// ***Single Product Page Slider start***
$(function(){


    $(".productThumbSlider").slick({
      slidesToShow: 4,
      arrows: false,
      vertical: true,
      asNavFor: ".productLargeSlider",
      focusOnSelect: true,
      responsive: [
        {
          breakpoint: 991,
          settings: {
            slidesToShow: 4,
            vertical: false,
          },
        },
      ],
    });
    $(".productLargeSlider").slick({
      slidesToShow: 1,
      arrows: false,
      asNavFor: ".productThumbSlider",
    });


})
// ***Single Product Page Slider End***
// *** Quantity Increment Decrement js ***
$(function() {
  $('.qty-selector').each(function() {
    const $container = $(this);
    const $value = $container.find('.qty-value');
    const $minus = $container.find('.minus');
    const $plus  = $container.find('.plus');

    let val = +$value.text();

    function update() {
      $value.text(val);
      $minus.prop('disabled', val <= 1);
    }

    $minus.on('click', () => { if (val > 1) val--; update(); });
    $plus.on('click',  () => { val++; update(); });

    update(); // initial state
  });
});
// *** Quantity Increment Decrement js End ***

// **Cart Page JS**
     $(document).ready(function() {
            // Product data
            const products = {
                'green-capsicum': {
                    price: 14.00,
                    qty: 5,
                    subtotal: 70.00
                },
                'red-capsicum': {
                    price: 14.00,
                    qty: 1,
                    subtotal: 14.00
                }
            };
            
            // Coupon codes and discounts
            const coupons = {
                'SAVE10': 0.10, // 10% discount
                'FRESH15': 0.15, // 15% discount
                'VEGGIE20': 0.20 // 20% discount
            };
            
            let activeCoupon = null;
            let discountAmount = 0;
            
            // Update cart totals
            function updateCartTotals() {
                let subtotal = 0;
                
                // Calculate subtotal from all products
                for (const product in products) {
                    subtotal += products[product].subtotal;
                }
                
                // Apply discount if coupon is active
                let total = subtotal;
                if (activeCoupon && coupons[activeCoupon]) {
                    discountAmount = subtotal * coupons[activeCoupon];
                    total = subtotal - discountAmount;
                    
                    // Add discount row if not already present
                    if (!$('.discount-row').length) {
                        $('.total-row.shipping').before(`
                            <div class="total-row discount-row">
                                <span>Discount (${activeCoupon}):</span>
                                <span style="color: #d9534f;">-$${discountAmount.toFixed(2)}</span>
                            </div>
                        `);
                    } else {
                        // Update existing discount row
                        $('.discount-row span:last-child').html(`-$${discountAmount.toFixed(2)}`);
                    }
                } else {
                    // Remove discount row if no coupon
                    $('.discount-row').remove();
                }
                
                // Update display
                $('#cart-subtotal').text('$' + subtotal.toFixed(2));
                $('#cart-total').text('$' + total.toFixed(2));
            }
            
            // Update product quantity and subtotal
            function updateProduct(productId) {
                const product = products[productId];
                product.subtotal = product.price * product.qty;
                
                // Update the UI
                $('#' + productId + '-qty').text(product.qty);
                $('#' + productId + '-subtotal').text('$' + product.subtotal.toFixed(2));
                
                // Update cart totals
                updateCartTotals();
            }
            
            // Handle quantity button clicks
            $('.plus-btn').click(function() {
                const productId = $(this).data('product');
                products[productId].qty += 1;
                updateProduct(productId);
            });
            
            $('.minus-btn').click(function() {
                const productId = $(this).data('product');
                if (products[productId].qty > 1) {
                    products[productId].qty -= 1;
                    updateProduct(productId);
                }
            });
            
            // Handle update cart button
            $('#update-cart').click(function() {
                alert('Cart has been updated!');
            });
            
            // Handle coupon application
            $('#apply-coupon').click(function() {
                const couponCode = $('#coupon-code').val().toUpperCase();
                
                if (couponCode === '') {
                    alert('Please enter a coupon code.');
                    return;
                }
                
                if (coupons[couponCode]) {
                    activeCoupon = couponCode;
                    alert(`Coupon "${couponCode}" applied successfully!`);
                    updateCartTotals();
                } else {
                    activeCoupon = null;
                    alert('Invalid coupon code. Please try again.');
                    updateCartTotals();
                }
            });
            
            // Handle enter key in coupon input
            $('#coupon-code').keypress(function(e) {
                if (e.which === 13) {
                    $('#apply-coupon').click();
                }
            });
            
            // Handle checkout button
            $('#proceed-checkout').click(function() {
                alert('Proceeding to checkout...');
            });
            
            // Handle return to shop button
            $('.return-btn').click(function(e) {
                e.preventDefault();
                alert('Returning to shop...');
            });
        });
// **Cart Page JS End**



// ** Checkout from js ***

  $(document).ready(function() {
            // Handle payment method selection
            $('.payment-option').click(function() {
                $('.payment-option').removeClass('selected');
                $(this).addClass('selected');
            });
            
            // Handle different address checkbox
            $('#different-address').change(function() {
                if ($(this).is(':checked')) {
                    $('#shipping-address-form').slideDown(300);
                } else {
                    $('#shipping-address-form').slideUp(300);
                }
            });
            
            // Copy billing address to shipping address when checkbox is checked
            $('#different-address').change(function() {
                if ($(this).is(':checked')) {
                    // Copy values from billing to shipping
                    $('.billing-input').each(function() {
                        const billingValue = $(this).val();
                        const inputName = $(this).attr('class').split(' ').find(c => c.includes('input'));
                        const shippingInput = $('.shipping-input').eq($('.billing-input').index(this));
                        
                        if (shippingInput.length && billingValue) {
                            shippingInput.val(billingValue);
                        }
                    });
                    
                    // Copy selected values from billing selects to shipping selects
                    $('.billing-input.form-select').each(function() {
                        const selectedValue = $(this).val();
                        const index = $('.billing-input.form-select').index(this);
                        const shippingSelect = $('.shipping-input.form-select').eq(index);
                        
                        if (shippingSelect.length && selectedValue) {
                            shippingSelect.val(selectedValue);
                        }
                    });
                }
            });
            
            // Handle place order button
            $('.place-order-btn').click(function() {
                const selectedPayment = $('.payment-option.selected').data('method');
                let paymentMethod = '';
                
                switch(selectedPayment) {
                    case 'cod':
                        paymentMethod = 'Cash on Delivery';
                        break;
                    case 'paypal':
                        paymentMethod = 'PayPal';
                        break;
                    case 'amazon':
                        paymentMethod = 'Amazon Pay';
                        break;
                }
                
                // Check if shipping address is different
                const differentAddress = $('#different-address').is(':checked');
                const addressType = differentAddress ? 'Shipping address is different from billing' : 'Shipping address is same as billing';
                
                alert(`Order placed successfully!\nPayment Method: ${paymentMethod}\n${addressType}\nTotal: $84.00`);
            });
            
            // Form validation
            $('input[type="text"], input[type="email"], input[type="tel"]').on('blur', function() {
                if ($(this).val().trim() === '' && !$(this).attr('placeholder').includes('optional')) {
                    $(this).css('border-color', '#ff6b6b');
                } else {
                    $(this).css('border-color', '#ddd');
                }
            });
            
            // Auto-fill button for testing
            $('#auto-fill').click(function() {
                $('.billing-input').each(function() {
                    const placeholder = $(this).attr('placeholder');
                    if (placeholder) {
                        if (placeholder.includes('first name')) $(this).val('John');
                        else if (placeholder.includes('last name')) $(this).val('Doe');
                        else if (placeholder.includes('Company')) $(this).val('ABC Corp');
                        else if (placeholder.includes('Email')) $(this).val('john.doe@example.com');
                        else if (placeholder.includes('Zip Code')) $(this).val('10001');
                        else if (placeholder.includes('Phone')) $(this).val('(123) 456-7890');
                        else if (placeholder.includes('address')) $(this).val('123 Main Street');
                        else if (placeholder.includes('City')) $(this).val('New York');
                    }
                });
                
                $('.billing-input.form-select').each(function() {
                    $(this).val($('option:eq(1)', this).val());
                });
            });
        });
// ** Checkout from js end ***




// ***Thank you page  js**
        $(document).ready(function() {
            // Set current date
            const today = new Date();
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            $('#current-date').text(today.toLocaleDateString('en-US', options));
            
            // Download Invoice as PDF
            $('#download-invoice').click(function() {
                // Show loading state
                const btn = $(this);
                const originalText = btn.html();
                btn.html('<i class="fas fa-spinner fa-spin"></i> Generating Invoice...');
                btn.prop('disabled', true);
                
                // Use html2canvas to capture the invoice content
                html2canvas(document.getElementById('invoice-content')).then(canvas => {
                    const imgData = canvas.toDataURL('image/png');
                    
                    // Create PDF
                    const { jsPDF } = window.jspdf;
                    const pdf = new jsPDF('p', 'mm', 'a4');
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = pdf.internal.pageSize.getHeight();
                    
                    // Add title
                    pdf.setFontSize(20);
                    pdf.text('INVOICE', pdfWidth / 2, 15, { align: 'center' });
                    pdf.setFontSize(12);
                    pdf.text('Order Confirmation & Payment Receipt', pdfWidth / 2, 22, { align: 'center' });
                    
                    // Add invoice details
                    pdf.setFontSize(10);
                    pdf.text(`Invoice #: INV-2023-78945`, 20, 35);
                    pdf.text(`Date: ${$('#current-date').text()}`, 20, 40);
                    pdf.text(`Order ID: #ORD-2023-78945`, 20, 45);
                    
                    // Add image of invoice content
                    const imgWidth = 170;
                    const imgHeight = (canvas.height * imgWidth) / canvas.width;
                    pdf.addImage(imgData, 'PNG', 20, 55, imgWidth, imgHeight);
                    
                    // Save the PDF
                    pdf.save(`Invoice_ORD-2023-78945_${today.getFullYear()}${(today.getMonth()+1).toString().padStart(2,'0')}${today.getDate().toString().padStart(2,'0')}.pdf`);
                    
                    // Reset button
                    btn.html(originalText);
                    btn.prop('disabled', false);
                    
                    // Show success message
                    alert('Invoice downloaded successfully!');
                }).catch(error => {
                    console.error('Error generating PDF:', error);
                    alert('There was an error generating the invoice. Please try again.');
                    
                    // Reset button
                    btn.html(originalText);
                    btn.prop('disabled', false);
                });
            });
            
            // Print Invoice
            $('#print-invoice').click(function() {
                const printContent = document.getElementById('invoice-content').innerHTML;
                const originalContent = document.body.innerHTML;
                
                document.body.innerHTML = `
                    <html>
                        <head>
                            <title>Invoice - Order #ORD-2023-78945</title>
                            <style>
                                body { font-family: Arial, sans-serif; padding: 20px; }
                                .invoice-header { text-align: center; margin-bottom: 30px; }
                                .invoice-title { font-size: 28px; font-weight: bold; }
                                .invoice-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                                .invoice-table th, .invoice-table td { padding: 10px; border: 1px solid #ddd; }
                                .invoice-table th { background-color: #f5f5f5; }
                                @media print {
                                    body { padding: 0; }
                                    .no-print { display: none; }
                                }
                            </style>
                        </head>
                        <body>
                            ${printContent}
                            <div class="no-print" style="text-align: center; margin-top: 30px;">
                                <button onclick="window.print()" style="padding: 10px 20px; background-color: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">Print Invoice</button>
                                <button onclick="location.reload()" style="padding: 10px 20px; background-color: #6c757d; color: white; border: none; border-radius: 5px; cursor: pointer; margin-left: 10px;">Close</button>
                            </div>
                        </body>
                    </html>
                `;
                
                window.print();
                document.body.innerHTML = originalContent;
                location.reload(); // Reload to restore original page
            });
            
            // Continue shopping button
            $('.btn-continue').click(function(e) {
                e.preventDefault();
                alert('Redirecting to shop...');
                // In a real application, this would redirect to the shop page
                // window.location.href = '/shop';
            });
            
            // Simulate order tracking link
            $('.order-id').click(function() {
                alert('Order tracking page would open here with detailed tracking information.');
            });
        });
// ***Thank you page  js End**