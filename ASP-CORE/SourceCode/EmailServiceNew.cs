using System.Net;
using System.Net.Mail;
using System.Text;
using System.Threading.Tasks;

namespace _88232020201_HoThuHang
{
    public class EmailServiceNew
    {
        public static async Task SendMailGoogleSmtp(
            string fromEmail,
            string toEmail,
            string subject,
            string htmlBody,
            string gmailUsername,
            string appPassword)
        {
            using var message = new MailMessage();
            message.From = new MailAddress(fromEmail, "_88232020201_HoThuHang");
            message.To.Add(toEmail);
            message.Subject = subject;
            message.Body = htmlBody;
            message.BodyEncoding = Encoding.UTF8;
            message.SubjectEncoding = Encoding.UTF8;
            message.IsBodyHtml = true;

            using var client = new SmtpClient("smtp.gmail.com", 587)
            {
                Credentials = new NetworkCredential(gmailUsername, appPassword),
                EnableSsl = true
            };

            await client.SendMailAsync(message);
        }
    }
}