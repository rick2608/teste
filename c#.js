using system

class program
{
    static void main(string[]args);
}

Console.WriteLine("Digite seu nome");
string nome = Console.ReadLine();

Console.WriteLine("Digite sua senha");
int senha = int.Parse(Console.ReadLine());

Console.WriteLine("Olá" + nome + "!");